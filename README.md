# TRUE Fitness — Landing Page

React + Vite + Tailwind CSS asosida qurilgan landing page. Figma dizayni asosida qayta tiklandi.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda `http://localhost:5173` ochiladi.

## Build (production)

```bash
npm run build
npm run preview
```

## Loyiha tuzilishi

```
src/
  assets/              # Rasm fayllari (hozircha placeholder)
  components/
    Header.jsx         # Yuqori navigatsiya + logo
    Hero.jsx           # Video/rasm fon + play tugma + sarlavha
    IntroBanner.jsx     # Ko'k banner — brend haqida qisqa matn
    ProductShowcase.jsx # "TRUE FITNESS" mahsulot bo'limi + carousel
    FeatureGrid.jsx     # 2x2 grid — afzalliklar kartalari
    Services.jsx        # Xizmatlar ro'yxati (6 icon) + rasm + "T" nishon
    CtaForm.jsx          # Forma — ism/email/telefon
    Footer.jsx           # Pastki qism — linklar va ijtimoiy tarmoqlar
  App.jsx               # Barcha komponentlarni birlashtiradi
  index.css             # Tailwind directives + global shrift sozlamalari
```

## MUHIM: Rasmlarni almashtirish

`src/assets/` papkasidagi quyidagi fayllar hozircha **placeholder** (kulrang fon + matn):

| Fayl | Qayerda ishlatiladi | Tavsiya etilgan o'lcham |
|---|---|---|
| `hero-gym.jpg` | Hero fon rasmi | 1600×900px va undan katta |
| `treadmill.png` | Mahsulot bo'limi (shaffof fon, PNG) | 700×700px |
| `runners-outdoor.jpg` | Feature grid, 1-karta | 900×700px |
| `gym-window.jpg` | Feature grid, 4-karta | 900×700px |
| `runner-side.jpg` | Services bo'limi rasmi | 900×1100px |
| `rooftop-gym.jpg` | CTA forma fon rasmi | 1600×900px |

Figma'dan asl rasmlarni export qilib (PNG/JPG, 2x), shu nomlar bilan `src/assets/` ichiga qo'ying — kodni o'zgartirish shart emas.

## Keyingi qadamlar (Figma bilan moslashtirish)

Figma dev mode'dan quyidagilarni olib, mos joylarga qo'ying:
1. **Ranglar** — `tailwind.config.js` ichidagi `brand.blue`, `accent.yellow`, `accent.teal` qiymatlarini Figma'dagi aniq hex kodlar bilan almashtiring.
2. **Shriftlar** — `index.html`dagi Google Fonts linkini va `tailwind.config.js`dagi `fontFamily`ni Figma'dagi aniq shrift nomlariga moslang.
3. **Matnlar** — har bir komponentdagi rus tilidagi matnlar taxminiy tiklangan (asl screenshot past sifatli edi). Figma'dan aniq matnlarni ko'chirib, mos komponentlarga joylashtiring.
4. **Spacing/o'lchamlar** — Tailwind klasslaridagi `px-`, `py-`, `gap-` qiymatlarini Figma'dagi aniq piksel qiymatlariga moslang.
