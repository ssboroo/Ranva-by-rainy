# Ranva by Rainy Desktop 0.38.1

Windows x64 болон macOS 14+ (Apple Silicon, Intel) дээр ажиллах Rust, Tauri 2, SQLite хувилбар. Засварлагчийн интерфэйсийг React, TypeScript ашиглан программ дотор багцалсан. Windows-ийн WebView2 Runtime шаардлагатай. Ажиллахад Node.js, PostgreSQL, GitHub бүртгэл болон үндсэн хөтчийг нээх шаардлагагүй.

## Mac дээр суулгах

DMG файлыг нээгээд Ranva by Rainy Desktop-ийг Applications руу чирнэ. Туршилтын багцад Apple Developer ID болон нотариатын баталгаажуулалт байхгүй. Төслөө нөөцлөхдөө `~/Library/Application Support/studio.rainy.ranva` хавтсыг хуулна.

## Ашиглах

1. Татсан ZIP файлыг задалж, Setup EXE эсвэл MSI суулгацын аль нэгийг ажиллуулна. WebView2 системд байхгүй бол суулгагч татаж суулгахад интернэт шаардаж болно. Зөөврийн EXE нь WebView2 суусан компьютерт ажиллана.
2. Эхлэхэд хоосон 1920 × 1080 хуудас нээгдэнэ. **Текст → Гарчиг нэмэх** ашиглаж, үсгийн хэвээс **Монгол** хэсгийг сонгоно.
3. **Ctrl+S** дарж хадгална. Зүүн дээд **R** товчоор төслүүдээ харах, өөр хэмжээ сонгох, хадгалсан загвараа дахин нээх боломжтой.
4. **Татах** товчоор бүтээлийн форматыг сонгоно.

## Хадгалалт

Программыг бүрэн хаасны дараа `%LOCALAPPDATA%\studio.rainy.ranva` хавтсыг бүхэлд нь нөөцөлнө. Төслийн өгөгдөл `ranva.sqlite3` файлд, оруулсан файлууд `media` дэд хавтаст хадгалагдана. Зөөврийн EXE ч мөн энэ компьютерийн хэрэглэгчийн хавтсыг ашиглана.

Өмнөх 0.36.x хувилбарын PostgreSQL сан тусдаа. Хуучин төслүүд автоматаар шилжихгүй. Онлайн AI, бусадтай зэрэг засах, үүлэн бүртгэл болон гаднын медиа хайлт энэ хувилбарт холбогдоогүй.

## Эх кодоос бүтээх

Windows x64, Rust stable MSVC, Visual Studio C++ Build Tools, Node.js 22, WebView2 суусан орчинд төслийн үндсэн хавтсаас ажиллуулна.

```powershell
npm ci --ignore-scripts
npm install --prefix desktop
node desktop/build.mjs
cd desktop
npx tauri icon ../public/ranva.svg
cd ..
./desktop/branding.ps1
cd desktop
npx tauri build --bundles nsis,msi
```

[MIT лиценз](../LICENSE) · [Фонтын лиценз](../public/ranva-fonts/SOURCES.txt)
