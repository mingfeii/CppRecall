#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::{fs, io::Write, path::PathBuf, sync::Mutex};
use tauri::{AppHandle, Manager, State};
use tauri_plugin_dialog::DialogExt;

const MAX_BYTES: usize = 5 * 1024 * 1024;
struct LibraryLock(Mutex<()>);

fn library_path(app: &AppHandle) -> Result<PathBuf, String> {
    let dir = app.path().app_data_dir().map_err(|e| e.to_string())?;
    fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir.join("personal-library.json"))
}

#[tauri::command]
fn load_personal_library(app: AppHandle, lock: State<'_, LibraryLock>) -> Result<Option<String>, String> {
    let _guard = lock.0.lock().map_err(|e| e.to_string())?;
    let path = library_path(&app)?;
    match fs::metadata(&path) {
        Ok(meta) if meta.len() > MAX_BYTES as u64 => Err("Personal library exceeds size limit.".into()),
        Ok(_) => fs::read_to_string(path).map(Some).map_err(|e| e.to_string()),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => Ok(None),
        Err(e) => Err(e.to_string()),
    }
}

#[tauri::command]
fn save_personal_library(app: AppHandle, lock: State<'_, LibraryLock>, content: String, expected: Option<String>) -> Result<(), String> {
    if content.len() > MAX_BYTES { return Err("Personal library exceeds size limit.".into()); }
    let _guard = lock.0.lock().map_err(|e| e.to_string())?;
    save_snapshot(library_path(&app)?, content, expected)
}

fn save_snapshot(path: PathBuf, content: String, expected: Option<String>) -> Result<(), String> {
    let existing = match fs::metadata(&path) {
        Ok(meta) if meta.len() > MAX_BYTES as u64 => return Err("Personal library exceeds size limit.".into()),
        Ok(_) => Some(fs::read_to_string(&path).map_err(|e| e.to_string())?),
        Err(e) if e.kind() == std::io::ErrorKind::NotFound => None,
        Err(e) => return Err(e.to_string()),
    };
    if existing != expected {
        return Err("Personal library changed in another window. Restart CppRecall before saving.".into());
    }
    let temp = path.with_extension(format!("json.{}.tmp", std::process::id()));
    {
        let mut file = fs::File::create(&temp).map_err(|e| e.to_string())?;
        file.write_all(content.as_bytes()).map_err(|e| e.to_string())?;
        file.sync_all().map_err(|e| e.to_string())?;
    }
    // Commit only after the complete new snapshot has been flushed.
    fs::rename(temp, path).map_err(|e| e.to_string())
}

#[tauri::command]
async fn export_personal_file(app: AppHandle, filename: String, content: String) -> Result<bool, String> {
    if content.len() > MAX_BYTES { return Err("Export exceeds size limit.".into()); }
    let safe = std::path::Path::new(&filename).file_name().and_then(|s| s.to_str()).unwrap_or("cpprecall.json");
    let Some(selected) = app.dialog().file().set_file_name(safe).blocking_save_file() else { return Ok(false); };
    let path = selected.into_path().map_err(|e| e.to_string())?;
    if let (Ok(selected), Ok(library)) = (fs::canonicalize(&path), fs::canonicalize(library_path(&app)?)) {
        if selected == library { return Err("Choose an export location outside the live personal library.".into()); }
    }
    fs::write(path, content).map_err(|e| e.to_string())?;
    Ok(true)
}

fn main() {
    tauri::Builder::default()
        .manage(LibraryLock(Mutex::new(())))
        .plugin(tauri_plugin_dialog::init())
        .invoke_handler(tauri::generate_handler![load_personal_library, save_personal_library, export_personal_file])
        .run(tauri::generate_context!())
        .expect("failed to run CppRecall");
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn snapshots_replace_only_expected_content() {
        let path = std::env::temp_dir().join(format!("cpprecall-snapshot-test-{}.json", std::process::id()));
        assert!(!path.exists());
        save_snapshot(path.clone(), "one".into(), None).unwrap();
        assert!(save_snapshot(path.clone(), "bad".into(), None).is_err());
        assert_eq!(fs::read_to_string(&path).unwrap(), "one");
        save_snapshot(path.clone(), "two".into(), Some("one".into())).unwrap();
        assert_eq!(fs::read_to_string(&path).unwrap(), "two");
        fs::remove_file(path).unwrap();
    }
}
