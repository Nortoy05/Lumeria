# Lumeria Beauty — Backend

Lumeria Beauty — ayollar va erkaklar uchun kosmetika internet-do'koni, backend qismi. **Burak** loyihasi strukturasi asosida yozilgan
(Express + TypeScript + MongoDB, MVC).

```
src/
├── server.ts            # MongoDB ulanish + serverni ishga tushirish
├── app.ts               # 1-ENTRANCE, 2-SESSIONS, 3-VIEWS, 4-ROUTERS
├── router.ts            # React (SPA) uchun JSON API
├── router-admin.ts      # /admin — EJS (SSR) admin panel
├── controllers/         # membercontroller, shopcontroller, productcontroller, ordercontroller
├── models/              # *.service.ts — biznes logika
├── schema/              # Mongoose modellari
├── libs/                # enums, types, Errors, config, uploader
├── views/  public/      # Admin panel EJS sahifalari, css, js
└── seed.ts              # Demo ma'lumotlar (npm run seed)
seed-assets/             # Seed uchun mahsulot va foydalanuvchi rasmlari
```

## Ishga tushirish

```bash
npm install
cp .env.example .env      # MONGO_URL, SESSION_SECRET, SECRET_TOKEN ni to'ldiring
npm run seed              # SHOP admin + 4 user + 36 ta mahsulot (rasmlari va 3 tilli tavsifi bilan)
npm run start:dev         # http://localhost:5005
```

## Burak'dan farqlar

| Burak | Lumeria |
|---|---|
| `MemberType.RESTAURANT` | `MemberType.SHOP` |
| `DISH, SALAD, DESSERT, DRINK, OTHER` | 9 bo'lim: `SKINCARE, CLEANSING, MASK_PACK, BODY_MOISTURIZER, BODY_WASH, BUBBLE_BATH, HAND_CARE, FOOT_CARE, FRAGRANCE` |
| — | `productGender`: `WOMEN` / `MEN` (ayollar va erkaklar bo'limi) |
| — | `productDescUz`, `productDescKo` — o'zbekcha va koreyscha tavsif (`productDesc` = inglizcha) |
| `ProductVolume` litr (0.5–2) | ml (15, 30, 50, 100, 200, 300, 500) |
| `ProductSize` | Mask Pack uchun: `STANDARD` = 1 dona, `SET` = 10 dona |
| `GET /member/restaurant` | `GET /member/shop` |
| `GET /product/all?...` | qo'shimcha `&productGender=WOMEN|MEN` filtri |
| `restaurantController` | `shopController` (`verifyShop`) |

Seed: `seed-assets/catalog.json` — 36 mahsulot (9 bo'lim × ayollar/erkaklar × 2), har biri 3 tilda tavsif va 2 ta rasm bilan.

## Tuzatilgan xatolar
- `getMyOrders`: `$lookup from: "OrderItems"` → `"orderItems"` (buyurtma mahsulotlari bo'sh chiqardi)
- `updateOrder`: `findByIdAndUpdate({...})` → `findOneAndUpdate({ _id, memberId })` (egasi tekshiriladi)
- `getTopUsers`: `sort +1` → `sort -1` (eng ko'p ball to'plaganlar)
- Product index: `ProductSize` → `productSize`
- Admin redirect: `'/ admin/...'` → `'/admin/...'`
- Uploader: `uploads/` papkalari avtomatik yaratiladi
- `build` skripti: mavjud bo'lmagan `extra.js` o'rniga views/public'ni `dist/` ga nusxalaydi
