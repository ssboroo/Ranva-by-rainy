# Ranva by Rainy — Windows x64

Windows дээр .NET 8 SDK, WiX, Node.js, PowerShell 7 суулгасны дараа төслийн үндсэн хавтсаас ажиллуулна.

```powershell
pwsh -NoProfile -File packaging/windows/standalone/build-standalone.ps1 -Version 0.36.4
```

Эхний удаа бүтээхэд Node.js болон PostgreSQL татах интернэт холболт хэрэгтэй. `builds` хавтас дотор огноо, цагтай дэд хавтас үүснэ. Ердийн суулгалтад `RanvaByRainySetup.exe`, байгууллагын суулгалтад `RanvaByRainySetup.msi` файлыг ашиглана. Суулгахад администраторын эрх шаардана.

Эхлүүлэх цэснээс **Ranva by Rainy**-г нээгээд **Эхлүүлэх** товчийг дарна. Өгөгдөл `%ProgramData%\Ranva by Rainy` хавтаст хадгалагдана. Canvix-ийн өмнөх суулгац тусдаа үлдэнэ. Нэг порт ашигладаг тул хоёуланг нь зэрэг эхлүүлэхгүй.

[Шинэ хувилбарууд](https://github.com/ssboroo/Ranva-by-rainy/releases) · [MIT лиценз](../../LICENSE)
