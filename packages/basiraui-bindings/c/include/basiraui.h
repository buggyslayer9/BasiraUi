/**
 * BasiraUI C Header — basiraui.h
 *
 * Public C API for embedding BasiraUI in C applications.
 * Compatible with C99 and later.
 *
 * PRD §6.3
 */

#ifndef BASIRAUI_H
#define BASIRAUI_H

#include <stdint.h>
#include <stdbool.h>
#include <stddef.h>

#ifdef __cplusplus
extern "C" {
#endif

/* ── Version ─────────────────────────────────────────────────────────────── */

#define BASIRAUI_VERSION_MAJOR 0
#define BASIRAUI_VERSION_MINOR 1
#define BASIRAUI_VERSION_PATCH 0

/* ── Error Handling ──────────────────────────────────────────────────────── */

typedef enum {
    BASIRAUI_OK = 0,
    BASIRAUI_ERROR_INIT = -1,
    BASIRAUI_ERROR_WINDOW = -2,
    BASIRAUI_ERROR_IPC = -3,
    BASIRAUI_ERROR_RENDERER = -4,
    BASIRAUI_ERROR_INVALID_ARG = -5,
    BASIRAUI_ERROR_NOT_FOUND = -6,
    BASIRAUI_ERROR_PERMISSION = -7,
    BASIRAUI_ERROR_TIMEOUT = -8,
} basiraui_error_t;

/** Get human-readable error description. */
const char* basiraui_error_string(basiraui_error_t err);

/* ── App Lifecycle ───────────────────────────────────────────────────────── */

typedef struct basiraui_app basiraui_app_t;

typedef struct {
    const char* app_name;
    int window_width;
    int window_height;
    const char* window_title;
    bool resizable;
    bool fullscreen;
} basiraui_config_t;

/** Initialize a default configuration. */
basiraui_config_t basiraui_config_default(void);

/** Create and initialize a BasiraUI application. */
basiraui_error_t basiraui_init(basiraui_app_t** app, const basiraui_config_t* config);

/** Run the application event loop (blocks until exit). */
basiraui_error_t basiraui_run(basiraui_app_t* app);

/** Request the application to quit. */
void basiraui_quit(basiraui_app_t* app);

/** Clean up and destroy the application. */
void basiraui_destroy(basiraui_app_t* app);

/* ── Window Management ───────────────────────────────────────────────────── */

typedef struct basiraui_window basiraui_window_t;

/** Get the main window. */
basiraui_window_t* basiraui_get_main_window(basiraui_app_t* app);

/** Set window title. */
basiraui_error_t basiraui_window_set_title(basiraui_window_t* win, const char* title);

/** Set window size. */
basiraui_error_t basiraui_window_set_size(basiraui_window_t* win, int width, int height);

/** Get window size. */
basiraui_error_t basiraui_window_get_size(basiraui_window_t* win, int* width, int* height);

/** Minimize the window. */
basiraui_error_t basiraui_window_minimize(basiraui_window_t* win);

/** Maximize the window. */
basiraui_error_t basiraui_window_maximize(basiraui_window_t* win);

/** Close the window. */
basiraui_error_t basiraui_window_close(basiraui_window_t* win);

/* ── IPC Bridge ──────────────────────────────────────────────────────────── */

typedef void (*basiraui_ipc_handler_t)(
    const char* channel,
    const void* data,
    size_t data_len,
    void* user_data
);

/** Register an IPC handler for a channel. */
basiraui_error_t basiraui_ipc_handle(
    basiraui_app_t* app,
    const char* channel,
    basiraui_ipc_handler_t handler,
    void* user_data
);

/** Send data over IPC. */
basiraui_error_t basiraui_ipc_send(
    basiraui_app_t* app,
    const char* channel,
    const void* data,
    size_t data_len
);

/* ── File System ─────────────────────────────────────────────────────────── */

/** Read a text file (caller must free the returned string). */
basiraui_error_t basiraui_fs_read_text(const char* path, char** out, size_t* out_len);

/** Write text to a file. */
basiraui_error_t basiraui_fs_write_text(const char* path, const char* content, size_t len);

/** Check if a file exists. */
bool basiraui_fs_exists(const char* path);

/* ── Dialog ──────────────────────────────────────────────────────────────── */

/** Show an open file dialog. Returns allocated path (caller must free), or NULL. */
char* basiraui_dialog_open_file(const char* title, const char* filter);

/** Show a save file dialog. Returns allocated path (caller must free), or NULL. */
char* basiraui_dialog_save_file(const char* title, const char* filter);

/** Show a message dialog. */
void basiraui_dialog_message(const char* title, const char* message);

#ifdef __cplusplus
}
#endif

#endif /* BASIRAUI_H */
