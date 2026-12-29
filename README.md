# Ranva by Rainy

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
