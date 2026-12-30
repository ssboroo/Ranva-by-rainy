# Ranva by Rainy

**Windows-д зориулсан [Rust + Tauri хувилбар](desktop/README.md)** · [Суулгацууд](https://github.com/ssboroo/Ranva-by-rainy/actions/workflows/ranva-tauri.yml)

## Вэб хувилбар

Монгол хэлээр постер, танилцуулга, сошиал нийтлэл, лого бүтээх нээлттэй эхийн график засварлагч. Next.js, React, TypeScript болон PostgreSQL ашигладаг.

## Компьютер дээр ажиллуулах

Node.js-ийн хувилбарыг [.node-version](.node-version) файлаас харна уу. PostgreSQL дээр тусдаа хоосон өгөгдлийн сан үүсгээд дараах командыг ажиллуулна.

```sh
git clone https://github.com/ssboroo/Ranva-by-rainy.git
cd Ranva-by-rainy
npm ci
cp .env.example .env
```

Windows дээр Git Bash ашиглана. PowerShell дээр сүүлийн мөрийн оронд `Copy-Item .env.example .env` ашиглана. `.env` дотор `DATABASE_URL` утгыг өөрийн өгөгдлийн сантай холбож, `SITE_URL` утгыг байршуулсан сайтын хаягаар тохируулна. Үндсэн хэл нь монгол. Нууц түлхүүрээ GitHub-д оруулахгүй.

```sh
npm run db:setup
npm run dev
```

[Засварлагчийг нээх](http://localhost:3000) · [Windows суулгац бүтээх](packaging/windows/README.md) · [Эх төслийн баримт бичиг](README.upstream.md)

Windows хувилбар тусдаа хавтас ашиглана. Өмнөх Canvix суулгацын өгөгдлийг автоматаар шилжүүлэхгүй. Эх төслийн дотоод API, тохиргооны хувьсагчдын нэрийг нийцтэй байлгахын тулд хадгалсан.

## MIT лиценз

Ranva by Rainy-ийн өөрчлөлт, орчуулга © 2026 ssboroo. [Canvix эх код](https://github.com/Edensystems/canv/tree/eb111232e635b771f9635ef06d99753087e0c593) © 2026 Ashiq Hussain Mir. Хоёр мэдэгдэл болон зөвшөөрлийн нөхцөлийг [LICENSE](LICENSE) файлд хадгалсан. Гуравдагч талын сан, медиа материалд өөрсдийн лиценз үйлчилнэ.

## Монгол үсгийн хэв

Засварлагчид текст сонгоод үсгийн хэвийн цэснээс **Монгол** хэсгийг нээнэ. Ө, Ү, Ё үсэгтэй монгол кириллийн 28 хэв, уламжлалт бичгийн Noto Sans Mongolian хамт суусан. Эдгээрийг ашиглахад Google Fonts руу холбогдох шаардлагагүй. Босоо бичвэрийн өрөлт тусдаа дэмжлэг шаарддаг. [Фонтын эх сурвалж, лиценз](public/ranva-fonts/SOURCES.txt)

## Холбоо барих

[ business@rainy.studio ](mailto:business@rainy.studio) · [Telegram @boroobro](https://t.me/boroobro) · [90220101](tel:+97690220101)
