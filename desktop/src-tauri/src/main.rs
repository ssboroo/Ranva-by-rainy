#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use std::{path::PathBuf, sync::Mutex, io::Write};
use rusqlite::{Connection,params,OptionalExtension};
use tauri::{Manager, State};
use base64::{Engine,engine::general_purpose::STANDARD};
struct Local { db:Mutex<Connection>, media:PathBuf }
fn err(e:impl std::fmt::Display)->String { e.to_string() }

#[tauri::command]
fn data(state:State<Local>, bucket:String, action:String, id:String, body:String)->Result<String,String> {
    if !matches!(bucket.as_str(),"design"|"template"|"library"|"brand"|"test") { return Err("Unknown collection".into()) }
    let db=state.db.lock().map_err(err)?;
    match action.as_str() {
        "list" => {
            let mut q=db.prepare("SELECT CASE WHEN bucket='design' THEN json_remove(body,'$.pages') ELSE body END FROM records WHERE bucket=? ORDER BY changed DESC").map_err(err)?;
            let rows=q.query_map([bucket],|r|r.get::<_,String>(0)).map_err(err)?.collect::<Result<Vec<_>,_>>().map_err(err)?;
            Ok(format!("[{}]",rows.join(",")))
        },
        "get"=>Ok(db.query_row("SELECT body FROM records WHERE bucket=? AND id=?",params![bucket,id],|r|r.get(0)).optional().map_err(err)?.unwrap_or_else(||"null".into())),
        "put"=>{
            let doc:serde_json::Value=serde_json::from_str(&body).map_err(err)?;
            if id.is_empty() || doc["id"].as_str()!=Some(id.as_str()) {return Err("Invalid record".into())}
            db.execute("INSERT INTO records(bucket,id,body,changed) VALUES(?1,?2,?3,unixepoch('subsec')) ON CONFLICT(bucket,id) DO UPDATE SET body=excluded.body,changed=excluded.changed",params![bucket,id,body]).map_err(err)?;
            Ok("true".into())
        },
        "remove"=>{ db.execute("DELETE FROM records WHERE bucket=? AND id=?",params![bucket,id]).map_err(err)?; Ok("true".into()) },
        _=>Err("Unknown operation".into())
    }
}

#[tauri::command]
fn media(state:State<Local>, id:String, offset:u64, chunk:String)->Result<String,String>{
    let (key,ext)=id.split_once('.').ok_or("Missing extension")?;
    if key.len()!=36 || !key.bytes().all(|b|b.is_ascii_hexdigit()||b==b'-') ||
       !matches!(ext,"jpg"|"png"|"webp"|"gif"|"svg"|"avif"|"mp3"|"wav"|"ogg"|"webm"|"mp4"|"m4a"|"mov"|"ttf"|"otf"|"woff"|"woff2") {return Err("Unsupported format".into())}
    let bytes=STANDARD.decode(chunk).map_err(err)?;
    let path=state.media.join(&id);
    let mut file=std::fs::OpenOptions::new().create_new(offset==0).append(true).open(&path).map_err(err)?;
    if file.metadata().map_err(err)?.len()!=offset {return Err("Offset mismatch".into())}
    file.write_all(&bytes).map_err(err)?;
    Ok(path.to_string_lossy().into_owned())
}

#[tauri::command]
fn check_mode()->bool {std::env::args().any(|arg|arg=="--verify-editor")}
#[tauri::command]
fn result(app:tauri::AppHandle, report:String)->Result<(),String>{
    if !check_mode(){return Err("Test only".into())}
    std::fs::write(app.path().app_local_data_dir().map_err(err)?.join("test.json"),report).map_err(err)?;
    app.exit(0); Ok(())
}
fn main(){
    tauri::Builder::default()
      .plugin(tauri_plugin_single_instance::init(|app,_,_|{
          if let Some(w)=app.get_webview_window("main"){let _=w.unminimize();let _=w.set_focus();}
      }))
      .setup(|app|{
          let root=app.path().app_local_data_dir()?;
          let media=root.join("media");
          std::fs::create_dir_all(&media)?;
          let db=Connection::open(root.join(if check_mode(){"verification.sqlite3"}else{"ranva.sqlite3"}))?;
          db.execute_batch("PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL; CREATE TABLE IF NOT EXISTS records(bucket TEXT,id TEXT,body TEXT NOT NULL,changed REAL,PRIMARY KEY(bucket,id));")?;
          app.manage(Local{db:Mutex::new(db),media});
          Ok(())
      })
      .invoke_handler(tauri::generate_handler![data,media,check_mode,result])
      .run(tauri::generate_context!()).expect("Ranva startup failed");
}
