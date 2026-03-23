/**
 * BasiraUI C SDK — Header
 *
 * A cross-platform desktop UI framework for building native-quality apps
 * using HTML/CSS frontend with C backend logic.
 *
 * Quick Start:
 *
 *   #include <basiraui.h>
 *
 *   int main() {
 *       basiraui_app_t* app;
 *       basiraui_config_t cfg = basiraui_config_default();
 *       cfg.app_name = "My App";
 *       cfg.entry = "./dist/index.html";
 *       cfg.theme = "./themes/duolingo.bss";
 *
 *       basiraui_init(&app, &cfg);
 *
 *       basiraui_ipc_handle(app, "get-data", my_handler, NULL);
 *
 *       basiraui_run(app);
 *       basiraui_destroy(app);
 *       return 0;
 *   }
 */

#ifndef BASIRAUI_H
#define BASIRAUI_H

#include <stdint.h>
#include <stdbool.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

/* ── Version ─────────────────────────────────────────────────────────── */

#define BASIRAUI_VERSION_MAJOR 0
#define BASIRAUI_VERSION_MINOR 1
#define BASIRAUI_VERSION_PATCH 0
#define BASIRAUI_VERSION_STRING "0.1.0"

/* ── Error Codes ─────────────────────────────────────────────────────── */

typedef enum {
    BASIRAUI_OK = 0,
    BASIRAUI_ERROR_INIT = -1,
    BASIRAUI_ERROR_RUNTIME = -2,
    BASIRAUI_ERROR_IPC = -3,
    BASIRAUI_ERROR_THEME = -4,
    BASIRAUI_ERROR_WINDOW = -5,
    BASIRAUI_ERROR_NOT_FOUND = -6,
} basiraui_error_t;

/* ── Forward Declarations ────────────────────────────────────────────── */

typedef struct basiraui_app basiraui_app_t;

/* ── Configuration ───────────────────────────────────────────────────── */

typedef struct {
    const char* app_name;         /* Application name */
    const char* entry;            /* Path to entry HTML file */
    const char* theme;            /* Path to .bss theme file (optional) */
    uint32_t    window_width;     /* Window width in pixels */
    uint32_t    window_height;    /* Window height in pixels */
    bool        resizable;        /* Is window resizable? */
    bool        fullscreen;       /* Start in fullscreen? */
    bool        debug;            /* Enable debug mode? */
    bool        decorations;      /* Show window decorations? */
    
    /* OS-Specific Features */
    bool        windows_mica;     /* Win11 Mica material */
    bool        windows_acrylic;  /* Win11 Acrylic material */
    const char* macos_title_bar_style; /* hidden, hiddenInset, transparent */
    const char* linux_gtk_theme;  /* Request specific GTK theme */
} basiraui_config_t;

/**
 * Returns a default configuration.
 */
basiraui_config_t basiraui_config_default(void);

/* ── Lifecycle ───────────────────────────────────────────────────────── */

/**
 * Initialize the BasiraUI app.
 *
 * @param[out] app   Pointer to receive the app handle.
 * @param[in]  cfg   Configuration struct.
 * @return           BASIRAUI_OK on success, error code otherwise.
 */
basiraui_error_t basiraui_init(basiraui_app_t** app, const basiraui_config_t* cfg);

/**
 * Run the application (blocking).
 * Returns when the app is closed.
 */
basiraui_error_t basiraui_run(basiraui_app_t* app);

/**
 * Destroy the app and free all resources.
 */
void basiraui_destroy(basiraui_app_t* app);

/* ── IPC ─────────────────────────────────────────────────────────────── */

/**
 * IPC handler callback type.
 *
 * @param args_json   JSON-encoded arguments from the frontend.
 * @param args_len    Length of args_json.
 * @param user_data   User-provided context pointer.
 * @param result_json Output: you must set this to a malloc'd JSON string.
 * @param result_len  Output: length of result_json.
 * @return            0 on success, non-zero on error.
 */
typedef int (*basiraui_ipc_handler_t)(
    const char* args_json,
    size_t      args_len,
    void*       user_data,
    char**      result_json,
    size_t*     result_len
);

/**
 * Register an IPC handler for a channel.
 */
basiraui_error_t basiraui_ipc_handle(
    basiraui_app_t*        app,
    const char*            channel,
    basiraui_ipc_handler_t handler,
    void*                  user_data
);

/**
 * Remove an IPC handler.
 */
basiraui_error_t basiraui_ipc_remove_handler(
    basiraui_app_t* app,
    const char*     channel
);

/**
 * Send a fire-and-forget message to the frontend.
 */
basiraui_error_t basiraui_ipc_send(
    basiraui_app_t* app,
    const char*     channel,
    const char*     data_json,
    size_t          data_len
);

/* ── Window ──────────────────────────────────────────────────────────── */

basiraui_error_t basiraui_window_set_title(basiraui_app_t* app, const char* title);
basiraui_error_t basiraui_window_set_size(basiraui_app_t* app, uint32_t w, uint32_t h);
basiraui_error_t basiraui_window_minimize(basiraui_app_t* app);
basiraui_error_t basiraui_window_maximize(basiraui_app_t* app);
basiraui_error_t basiraui_window_close(basiraui_app_t* app);
basiraui_error_t basiraui_window_set_fullscreen(basiraui_app_t* app, bool flag);

/* ── Theme ───────────────────────────────────────────────────────────── */

/**
 * Load a .bss theme file.
 */
basiraui_error_t basiraui_load_theme(basiraui_app_t* app, const char* path);

/* ── Utilities ───────────────────────────────────────────────────────── */

/**
 * Get the BasiraUI version string.
 */
const char* basiraui_version(void);

#ifdef __cplusplus
}
#endif

#endif /* BASIRAUI_H */
