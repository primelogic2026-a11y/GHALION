# Ghalion Camp — Website

موقع **غاليون كامب** — تخييم صحراوي في غرود سمل، الفيوم.
Built with React 19 + Vite + Tailwind v4 + Framer Motion + Lenis.

---

## ⚠️ لازم تتملى قبل النشر / Fill these before going live

كل القيم دي في ملف واحد: [`src/data/site.js`](src/data/site.js) — مكتوب جنبها `PLACEHOLDER`.

> رقم الواتساب والتليفون اتملوا خلاص (`201559477719`).

| الحقل | دلوقتي | لازم يبقى |
|---|---|---|
| `email` | `hello@ghalioncamp.com` | الإيميل الرسمي |
| `bookingFormUrl` | رابط وهمي | لينك **viewform** بتاع فورم جوجل |
| `instagram` / `facebook` | روابط وهمية | حسابات السوشيال الحقيقية |
| `location.lat` / `.lng` | `29.1950, 30.3600` | الإحداثيات الدقيقة للكامب |
| `location.mapsUrl` | بحث جوجل | اللينك المختصر من خرائط جوجل |

> **الإحداثيات دلوقتي تقريبية** لمنطقة غرود سمل غرب الفيوم — مش بن الكامب نفسه.
> الموقع بيقول ده صراحةً للزائر (`location.approx`)، بس لازم تتظبط.

---

## التشغيل / Running

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # → dist/
npm run preview  # معاينة البيلد
```

النشر: ارفع مجلد `dist/` على أي static host (Netlify / Vercel / Cloudflare Pages / hosting عادي).

---

## المحتوى / Content

### الأسعار والباقات
كلها في `src/data/site.js` → `PACKAGES`. الأرقام مأخوذة من بروشور الكامب:

| الباقة | السعر (للفرد) |
|---|---|
| خدمات الكامب فقط | 200 ج.م |
| تخييم فقط (بدون وجبات) | 700 ج.م |
| تجربة ليلة واحدة | 1,500 ج.م |
| تجربة ليلتين (عرض) | 2,800 ج.م |

### المنيو
`src/data/site.js` → `MENU`. الفطار 260، مندي فراخ 350/400، مندي بط 400/500، مبكبكة ليبية ولحم ضاني 1200/كيلو.

> لو غيّرت سعر أو أضفت صنف، ضيف الاسم في **كل** ملفات اللغات تحت `menu.items`.

### الصور
في `public/img/`. مستخرجة من بروشور الكامب (`Gallion Camp Details.pdf`) وصور الموبايل.
الجاليري نفسها في `src/data/site.js` → `GALLERY`، وكل صورة ليها `cat` بيتفلتر بيها.

---

## اللغات / Languages

7 لغات: **AR · EN · FR · DE · ES · EL · JA** — في `src/i18n/locales/`.

- اللغة بتتحدد من: اختيار محفوظ في `localStorage` → لغة المتصفح → إنجليزي.
- العربي بيقلب الصفحة `dir="rtl"` وبيبدّل الخط تلقائي.
- أي مفتاح ناقص في لغة بيرجع تلقائي للإنجليزي — مش هيبان فاضي.

عشان تضيف نص جديد: ضيفه في `en.js` الأول، وبعدين في باقي اللغات بنفس المسار.

> **ملاحظة عن الأنيميشن:** `SplitText` بيقطّع النص حرف حرف في اللغات اللاتينية،
> وكلمة كلمة في العربي — لأن تقطيع الحروف بيكسّر شكل الحروف المتصلة.

---

## البنية / Structure

```
src/
├─ data/site.js          ← كل الداتا والإعدادات (ابدأ من هنا)
├─ i18n/
│  ├─ index.jsx          ← محرك الترجمة + RTL + تنسيق الأرقام
│  └─ locales/*.js       ← 7 لغات
├─ lib/
│  ├─ motion.js          ← متغيرات الأنيميشن المشتركة
│  └─ hooks.js           ← Lenis، reduced-motion، active section، scroll lock
├─ lib/router.js         ← راوتر hash صغير (صفحتين بس)
└─ components/
   ├─ ui/                ← Reveal · Parallax · SplitText · Magnetic · Cursor · Starfield
   ├─ Preloader · Nav · Hero · Marquee
   ├─ Story · Pillars · Experience
   ├─ Stay · MenuSection · Gallery · Location
   ├─ Booking · Faq · Footer
   └─ Safari.jsx         ← صفحة الـ 4×4 (مسار #/safari)
```

---

## الصفحات / Routes

صفحتين بس، براوتر hash عشان `dist/` يفضل يشتغل على أي static host من غير إعداد rewrite:

| المسار | الصفحة |
|---|---|
| `/` | الكامب (كل السكاشن) |
| `/#/safari` | سفاري 4×4 |

المسارات معرّفة في [`src/lib/router.js`](src/lib/router.js) في مصفوفة `ROUTES`. أي hash تاني (زي `#booking`) بيرجع للصفحة الرئيسية.

### سفاري 4×4
- البرامج والأسعار: `src/data/site.js` → `SAFARI` (٥ برامج، السعر **للبرنامج** مش للفرد).
- الأسعار كلها **من غير وجبات** — الملاحظة دي ظاهرة صريحة تحت الجدول.
- الانتقالات من القاهرة والجيزة: مكتوبة في `transfer` في ملفات اللغات، وظاهرة في مكانين — سكشن الموقع في الصفحة الرئيسية، وجنب ملاحظة الوجبات في صفحة السفاري.
- الصور في `public/img/safari/`، والفيديوهات في `public/video/` (MP4 مضغوط + poster لكل واحد).

---

## الألوان / Palette

معرّفة كـ Tailwind theme tokens في `src/index.css`:

| Token | Hex | الاستخدام |
|---|---|---|
| `ink` | `#111111` | الخلفية الداكنة |
| `offwhite` | `#f4efe3` | النص على الداكن |
| `paper` / `sand-light` | `#f4f1ea` / `#eae3d2` | الخلفيات الفاتحة |
| `sand` | `#c8b9a6` | الرمادي الرملي |
| `gold` | `#c9a24d` | اللون الأساسي (من اللوجو) |
| `gold-light` / `gold-deep` | `#e3c178` / `#9a7730` | هوفر / نص على فاتح |
| `ember` | `#c43232` | العروض والتنبيهات |

الخطوط: **Playfair Display** (عناوين) · **Inter** (نصوص) · **JetBrains Mono** (ليبلز) · **Noto Kufi Arabic** + **Amiri** (عربي).

---

## الأنيميشن / Motion

- **Lenis** smooth scroll (بيتوقف تلقائي مع `prefers-reduced-motion`)
- Scroll reveals + parallax على كل سكشن
- `<canvas>` starfield في الهيرو والسكاشن الداكنة — بيوقف نفسه لما يخرج من الشاشة
- Custom cursor (على الديسكتوب بس)
- Preloader بيستنى صورة الهيرو، بحد أقصى 2.6 ثانية

كل ده بيتعطّل احترامًا لـ `prefers-reduced-motion`.

---

## اعتمادات / Credits

- التصوير: **Ashraf**
- المحتوى والأسعار: بروشور غاليون كامب
