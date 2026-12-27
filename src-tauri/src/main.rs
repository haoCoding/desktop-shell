// Windows 发布版不弹出控制台窗口
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{
    AppHandle, Manager, State, WindowEvent, Wry,
    menu::{Menu, MenuItem},
    tray::{MouseButton, MouseButtonState, TrayIconBuilder, TrayIconEvent},
};
use tauri_plugin_window_state::StateFlags;

struct TrayItems {
    show: MenuItem<Wry>,
    quit: MenuItem<Wry>,
}

/// 翻译只在前端维护一份，启动和切换语言时由前端把托盘菜单文字传过来
#[tauri::command]
fn set_tray_labels(items: State<TrayItems>, show: &str, quit: &str) -> tauri::Result<()> {
    items.show.set_text(show)?;
    items.quit.set_text(quit)
}

fn show_main_window(app: &AppHandle) -> tauri::Result<()> {
    let window = app
        .get_webview_window("main")
        .expect("main 窗口在 tauri.conf.json 中定义，关闭时只隐藏不销毁");
    window.show()?;
    window.unminimize()?;
    window.set_focus()
}

fn create_tray(app: &AppHandle) -> tauri::Result<()> {
    let show = MenuItem::with_id(app, "show", "Show window", true, None::<&str>)?;
    let quit = MenuItem::with_id(app, "quit", "Quit", true, None::<&str>)?;

    TrayIconBuilder::new()
        .icon(app.default_window_icon().unwrap().clone())
        .menu(&Menu::with_items(app, &[&show, &quit])?)
        .show_menu_on_left_click(false)
        .on_menu_event(|app, event| match event.id().as_ref() {
            "show" => show_main_window(app).unwrap(),
            "quit" => app.exit(0),
            _ => {}
        })
        .on_tray_icon_event(|tray, event| {
            if let TrayIconEvent::Click {
                button: MouseButton::Left,
                button_state: MouseButtonState::Up,
                ..
            } = event
            {
                show_main_window(tray.app_handle()).unwrap();
            }
        })
        .build(app)?;

    app.manage(TrayItems { show, quit });
    Ok(())
}

fn main() {
    tauri::Builder::default()
        // 必须第一个注册，第二个实例才能在其他插件初始化之前退出
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
            show_main_window(app).unwrap();
        }))
        .plugin(tauri_plugin_store::Builder::new().build())
        .plugin(
            tauri_plugin_window_state::Builder::new()
                // 不记录是否可见：从托盘退出时窗口是隐藏的，记录下来会导致下次启动看不到窗口
                .with_state_flags(StateFlags::SIZE | StateFlags::POSITION | StateFlags::MAXIMIZED)
                .build(),
        )
        .invoke_handler(tauri::generate_handler![set_tray_labels])
        .setup(|app| Ok(create_tray(app.handle())?))
        .on_window_event(|window, event| {
            // 关闭窗口只是收进托盘，从托盘菜单退出
            if let WindowEvent::CloseRequested { api, .. } = event {
                api.prevent_close();
                window.hide().unwrap();
            }
        })
        .build(tauri::generate_context!())
        .expect("failed to start application")
        .run(|_app, _event| {
            // 点击 Dock 图标时重新显示窗口
            #[cfg(target_os = "macos")]
            if let tauri::RunEvent::Reopen { .. } = _event {
                show_main_window(_app).unwrap();
            }
        });
}
