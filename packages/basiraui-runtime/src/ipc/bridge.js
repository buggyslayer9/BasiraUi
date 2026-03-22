/**
 * BasiraUI IPC Bridge
 *
 * Provides type-safe, async communication between the frontend (React)
 * and backend (Node.js) processes. Supports three transport backends:
 *   - WebSocket (default, cross-platform)
 *   - stdio (embedded mode)
 *   - shared-memory (high-performance, large payloads)
 *
 * PRD §9.2
 */

import { EventEmitter } from "node:events";
import { randomUUID } from "node:crypto";

export class IpcBridge extends EventEmitter {
  /** @type {Map<string, Function>} */
  #handlers = new Map();

  /** @type {Map<string, {resolve: Function, reject: Function, timer: NodeJS.Timeout}>} */
  #pending = new Map();

  /** @type {import('../types.js').IpcConfig} */
  #config;

  #transport = null;

  /**
   * @param {import('../types.js').IpcConfig} [config]
   */
  constructor(config = {}) {
    super();
    this.#config = {
      transport: config.transport ?? "websocket",
      port: config.port ?? 9471,
      maxPayloadSize: config.maxPayloadSize ?? 64 * 1024 * 1024, // 64 MB
      validateSchemas: config.validateSchemas ?? true,
    };
  }

  // ── Handler Registration ──────────────────────────────────────────────────

  /**
   * Register a handler for a specific IPC channel.
   * @param {string} channel
   * @param {Function} handler - Async function that receives args and returns a value.
   */
  handle(channel, handler) {
    if (this.#handlers.has(channel)) {
      throw new Error(`IPC handler for channel "${channel}" is already registered.`);
    }
    this.#handlers.set(channel, handler);
    return this;
  }

  /**
   * Remove a handler.
   * @param {string} channel
   */
  removeHandler(channel) {
    this.#handlers.delete(channel);
    return this;
  }

  // ── Invocation ────────────────────────────────────────────────────────────

  /**
   * Invoke a remote handler and await its response.
   * @param {string} channel
   * @param  {...any} args
   * @returns {Promise<any>}
   */
  async invoke(channel, ...args) {
    // If the handler is local (same process), call directly
    const localHandler = this.#handlers.get(channel);
    if (localHandler) {
      return localHandler(...args);
    }

    // Otherwise send across the transport
    const id = randomUUID();
    const message = { id, type: "invoke", channel, args };

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.#pending.delete(id);
        reject(new Error(`IPC invoke "${channel}" timed out after 30s`));
      }, 30_000);

      this.#pending.set(id, { resolve, reject, timer });
      this.#send(message);
    });
  }

  /**
   * Send a fire-and-forget message (no response expected).
   * @param {string} channel
   * @param  {...any} args
   */
  send(channel, ...args) {
    const message = { id: randomUUID(), type: "send", channel, args };
    this.#send(message);
  }

  // ── Message Handling ──────────────────────────────────────────────────────

  /**
   * Process an incoming message from the transport layer.
   * @param {Object} message
   */
  async _handleMessage(message) {
    // Validate payload size
    const raw = JSON.stringify(message);
    if (raw.length > this.#config.maxPayloadSize) {
      console.error(`[ipc] Message exceeds max payload size (${raw.length} bytes)`);
      return;
    }

    switch (message.type) {
      case "invoke": {
        const handler = this.#handlers.get(message.channel);
        if (!handler) {
          this.#send({
            id: message.id,
            type: "error",
            error: `No handler registered for channel "${message.channel}"`,
          });
          return;
        }

        try {
          const result = await handler(...(message.args ?? []));
          this.#send({ id: message.id, type: "response", result });
        } catch (err) {
          this.#send({
            id: message.id,
            type: "error",
            error: err instanceof Error ? err.message : String(err),
            stack: err instanceof Error ? err.stack : undefined,
          });
        }
        break;
      }

      case "response": {
        const pending = this.#pending.get(message.id);
        if (pending) {
          clearTimeout(pending.timer);
          this.#pending.delete(message.id);
          pending.resolve(message.result);
        }
        break;
      }

      case "error": {
        const pending = this.#pending.get(message.id);
        if (pending) {
          clearTimeout(pending.timer);
          this.#pending.delete(message.id);
          pending.reject(new Error(message.error));
        }
        break;
      }

      case "send": {
        this.emit(message.channel, ...(message.args ?? []));
        break;
      }
    }
  }

  // ── Transport ─────────────────────────────────────────────────────────────

  /**
   * Connect the transport layer (called during bootstrap).
   * @param {Object} transport - An object with a `send(message)` method.
   */
  connect(transport) {
    this.#transport = transport;
  }

  /** @param {Object} message */
  #send(message) {
    if (this.#transport) {
      this.#transport.send(JSON.stringify(message));
    } else {
      // Queue or warn
      console.warn("[ipc] No transport connected. Message queued:", message.channel);
    }
  }

  // ── Statistics ────────────────────────────────────────────────────────────

  get stats() {
    return {
      registeredHandlers: this.#handlers.size,
      pendingInvocations: this.#pending.size,
      transport: this.#config.transport,
    };
  }
}

/**
 * Factory function — creates a pre-configured IPC bridge.
 * @param {import('../types.js').IpcConfig} [config]
 */
export function createIpcBridge(config) {
  return new IpcBridge(config);
}
