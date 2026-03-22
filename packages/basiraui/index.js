/**
 * BasiraUI — Runtime stub
 *
 * This file is a placeholder. In a real BasiraUI desktop app the runtime
 * replaces this module with native bindings at build time.
 */
"use strict";

function notAvailable(name) {
  return function () {
    throw new Error(
      `basiraui.${name}() is not available outside a BasiraUI desktop runtime. ` +
      "Are you running in a web browser?"
    );
  };
}

module.exports = {
  invoke: notAvailable("invoke"),
  ipc: {
    handle: notAvailable("ipc.handle"),
    removeHandler: notAvailable("ipc.removeHandler"),
    send: notAvailable("ipc.send"),
    on: notAvailable("ipc.on"),
  },
  getAppInfo: notAvailable("getAppInfo"),
};
