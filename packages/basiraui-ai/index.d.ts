/**
 * @basiraui/ai — LLM Integration Helpers
 */

export interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface CompletionOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  stream?: boolean;
}

export interface LlmProvider {
  /** Send a chat completion request. */
  chat(messages: ChatMessage[], options?: CompletionOptions): Promise<string>;

  /** Stream a chat completion, yielding chunks. */
  chatStream(
    messages: ChatMessage[],
    options?: Omit<CompletionOptions, "stream">,
  ): AsyncIterable<string>;

  /** Generate embeddings for a text. */
  embed(text: string): Promise<number[]>;
}

/** Create an OpenAI-compatible provider. */
export function openai(apiKey: string, options?: { baseUrl?: string }): LlmProvider;

/** Create an Ollama (local) provider. */
export function ollama(options?: { baseUrl?: string; model?: string }): LlmProvider;
