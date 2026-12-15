<div align="center">
  <img src="assets/og-image.jpg" alt="Opaida Mazed, graphic designer, web developer and video editor" width="100%">
</div>

<h1 align="center">Opaida Mazed · عبيدة مزيد</h1>

<p align="center">
  <strong>Graphic designer · Web developer · Video editor</strong>
</p>

<p align="center" dir="rtl">
  مصمم جرافيك · مطوّر مواقع · مونتير فيديو · الإسكندرية، مصر
</p>

<p align="center">
  HTML5 · CSS3 · Vanilla JavaScript · Firebase Auth + Realtime Database · GitHub Pages
</p>

<p align="center">
  <a href="https://opaidamazed.github.io/">opaidamazed.github.io</a> ·
  <a href="https://www.instagram.com/opaidamazed/">Instagram</a> ·
  <a href="https://www.behance.net/DESIGNEROPAIDA1">Behance</a> ·
  <a href="https://www.youtube.com/channel/UCdNLbfKAnmj7rJEFD4nutcw">YouTube</a> ·
  <a href="https://www.slashlink.io/opaidamazed">كل لينكاتي</a>
</p>

---

## 🪄 الفكرة · The idea

<p dir="rtl">الموقع ده صفحة واحدة، مكتوبة بإيد، من غير فريمورك ومن غير خطوة بناء ومن غير أي بيج بلدر. الملف بيترفع زي ما هو، والصفحة بتشتغل.</p>

<p dir="rtl">اللي بيتغير من مشروع لمشروع مش اللون ولا الحركة، لكن السؤال اللي بيبدأ بيه كل شغل: إيه اللي هيخلّي الناس تفتكر التصميم بعد ما تقفل الصفحة؟</p>

<p dir="rtl">والريبو ده هو نفس الملفات اللي الموقع شغال بيها، مش نسخة تانية ولا مشروع منفصل. لو حابب تشوف إزاي الصفحة اتعملت من جوه، كل حاجة قدامك.</p>

## ✨ What's inside

| Section | What it does |
| --- | --- |
| Hero | the name, and two ways out: see the work or get in touch |
| Services | three cards: graphic design, web design, video editing |
| Portfolio | a filterable gallery of design work |
| Built sites | an overlay with 12 cards linking to live sites |
| Testimonials | client quotes, read from the database |
| Contact | WhatsApp, the link hub, and an in-page assistant |

## 🖼️ المعرض · The gallery

<p dir="rtl">المعرض بيانات مش ماركب. كل عنصر ليه قسم ونسبة أبعاد ومسار، والتصميم بيظهر كامل بنسبة أبعاده من غير قص.</p>

<p dir="rtl">عشر تصميمات تعليمية موجودة كملفات جوه الريبو نفسه، وأي عنصر بيتضاف من لوحة التحكم بيتحفظ في قاعدة البيانات، فالمعرض ممكن يجمع الاتنين.</p>

<p dir="rtl">الفلاتر الظاهرة دلوقتي: الكل، التصميمات التعليمية، سوشيال ميديا، الشعارات. فيه فلتر للفيديوهات متجهّز بس مخفي لحد ما يبقى فيه فيديوهات.</p>

<p dir="rtl">المعرض أهم جزء في الصفحة، وبيتحمّل من ملفات محلية عشان يفتح بسرعة ومن غير ما يعتمد على خدمة استضافة صور.</p>

The ten educational designs are local files under `assets/designs/edu`, one folder per category as batches arrive. Items added through the panel live in the database instead, so the gallery can hold both without a redeploy.

## 🛠️ Tech stack

| Layer | What it is |
| --- | --- |
| Markup | one HTML file, plus `extra-sites.js` for the newer site cards |
| Styling | CSS custom properties, gradients, keyframes and media queries; no CSS framework |
| Behaviour | vanilla JavaScript, no framework and no bundler |
| Content | Firebase Realtime Database: the gallery items, the testimonials and the assistant's replies |
| Sign-in | Firebase Authentication, used by the content panel |
| Type | Changa for display and IBM Plex Sans Arabic for text, from Google Fonts |
| SEO | JSON-LD, Open Graph, Twitter cards, `robots.txt`, `sitemap.xml` |
| Hosting | GitHub Pages, published from `main` |

### Notes for whoever reads the code

The page is one HTML file on purpose, with `extra-sites.js` kept separate because the newer site cards were added after the fact. There is no framework, no bundler and no build step: the file is uploaded as it is.

Two things load from outside: Google Fonts for the two families, and the Firebase SDK from its CDN. Everything else, including every gallery image that ships with the repo, is a local file.

Each visible string carries both languages in `data-ar` and `data-en` attributes, and one button swaps `documentElement.lang` along with the text. That is the whole translation layer.

## 🗂️ Repository map

```text
opaidamazed.github.io/
├── index.html              # the page: markup, styles and scripts
├── extra-sites.js          # 7 extra site cards appended to the sites grid
├── assets/
│   ├── about.jpg           # portrait used in the about section
│   ├── favicon.png         # square site icon
│   ├── apple-touch-icon.png
│   ├── og-image.jpg        # link preview image for social
│   └── designs/
│       └── edu/            # 01.jpg ... 10.jpg, the educational designs
├── thumbs/                 # preview images for the built sites
├── robots.txt
└── sitemap.xml
```

## 🔐 لوحة التحكم · The panel

<p dir="rtl">فيه لوحة تحكم بتفتح بتسجيل دخول من Firebase، وبتكتب في قاعدة البيانات مباشرة: التقييمات، وعناصر المعرض، ونصوص البوت. يعني المحتوى بيتغيّر من غير ما الكود يتغيّر ومن غير نشر جديد.</p>

## 🚀 Run it locally

```bash
git clone https://github.com/opaidamazed/opaidamazed.github.io.git
cd opaidamazed.github.io
python3 -m http.server 8080
# open http://localhost:8080
```

Serve the folder from any static server and it runs. Internet is needed for the fonts and the database.

<p dir="rtl">مفيش أي حزم تتسطّب ومفيش خطوة بناء: الملف بيتفتح وبيشتغل على طول.</p>

## 📊 بالأرقام · By the numbers

<p dir="rtl">الأرقام دي هي اللي الموقع بيعرضها، وبتتحدّث لما الشغل يزيد:</p>

| Number | What it counts |
| --- | --- |
| 36+ | مشروع منجز · projects shipped |
| 20+ | عميل · clients |
| 5+ | سنوات خبرة · years of practice |
| 12 | موقع مبني · live sites linked from the page |

## ⭐ لو وصلت لحد هنا · You made it this far

<p dir="rtl">لو الشغل ده عجبك، افتح الريبو ودوس Star فوق على اليمين. النجمة مجانية، وبتاخد ثانية، وبتفرق مع مصمم شغال من الإسكندرية.</p>

If the page made you stop scrolling, open the repo and tap Star in the top right. That is the whole ask.

**[github.com/opaidamazed/opaidamazed.github.io](https://github.com/opaidamazed/opaidamazed.github.io)**

## 📬 تواصل · Say hello

- الموقع · Live site: <https://opaidamazed.github.io/>
- كل اللينكات في مكان واحد · All links: <https://www.slashlink.io/opaidamazed>
- Instagram: <https://www.instagram.com/opaidamazed/>
- Behance: <https://www.behance.net/DESIGNEROPAIDA1>
- YouTube: <https://www.youtube.com/channel/UCdNLbfKAnmj7rJEFD4nutcw>

<p dir="rtl">عايز تستخدم تصميم من الشغل ده؟ كلّمنا الأول. <span dir="ltr">Want to reuse a design or the identity? Ask first.</span></p>
