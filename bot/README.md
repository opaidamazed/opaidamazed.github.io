# Opaida Bot — نسخة مستقلة

شات البوت اللي كان على البورتفوليو، اتفصل هنا في مجلد لوحده عشان تحمّله وتستخدمه على أي موقع تاني.
الموقع نفسه مابقاش فيه أي حاجة من البوت — لا زرار، لا شات، لا كود.

## الملفات

| الملف | إيه ده |
| --- | --- |
| `index.html` | صفحة معاينة فيها البوت شغّال، وفيها الماركب اللي هتنسخه |
| `bot.css` | ستايل البوت كامل (الواجهة + الزرار العايم) |
| `bot.js` | المنطق: فتح وقفل، رسايل، ردود جاهزة، واتصال بالـ worker |
| `worker-example.js` | كود Cloudflare Worker بسيط يخفي مفتاح الـ API |
| `README.md` | الملف ده |

## التركيب على أي موقع — 3 خطوات

1. **انسخ الماركب**: افتح `index.html` وخد من `<!-- ===== البوت: انسخ من هنا ===== -->` لحد `<!-- ===== لحد هنا ===== -->`، وحطه قبل `</body>` في موقعك.
2. **اربط الملفات**: حط دول قبل `</body>` كمان:
   ```html
   <link rel="stylesheet" href="bot.css">
   <script src="bot.js"></script>
   ```
3. **حدّد الـ worker** (اختياري بس مستحسن): افتح `bot.js` وغيّر
   ```js
   workerUrl: 'https://REPLACE-WITH-YOUR-WORKER-URL.workers.dev'
   ```
   لرابط الـ worker بتاعك.

من غير خطوة 3 البوت بيشتغل بردو، بس بيرد بالردود الجاهزة اللي في `CONFIG.replies` (خدمات، أسعار، تسليم، تواصل) بدل الذكاء الاصطناعي.

## الـ Worker (عشان البوت يبقى ذكي)

البوت مش بيكلم OpenRouter مباشرة — لأن كده المفتاح هيبقى في المتصفح وأي حد ياخده. بدل كده:

1. انشر `worker-example.js` على Cloudflare Workers:
   ```bash
   npm i -g wrangler
   wrangler init opaida-bot
   wrangler secret put OPENROUTER_API_KEY   # الصق المفتاح هنا، مش في الكود
   wrangler deploy
   ```
2. خد الرابط اللي طلع وحطه في `workerUrl` جوه `bot.js`.
3. (اختياري) غيّر الموديل: `wrangler secret put MODEL` — الافتراضي `openai/gpt-4o-mini`.

**مهم:** مفيش أي مفتاح أو سر في المجلد ده، ومالوش لازمة يبقى فيه. المفتاح مكانه الوحيد هو secrets الـ Worker.

## التعديل

- **شخصية البوت والأسعار**: `CONFIG.systemPrompt` في `bot.js`.
- **الردود الجاهزة**: `CONFIG.replies` في `bot.js`.
- **الألوان**: أول بلوك في `bot.css` (`#chatBox,.chat-bubble{--c5:...}`). المتغيرات دي معمولة للبوت بس، فمش هتأثر على ستايل موقعك.
- **الاسم والصورة**: في الماركب جوه `index.html` (`.chat-bname` و `.chat-bav`).

## ملاحظات

- البوت عربي RTL، وبيشتغل على أي صفحة حتى لو الموقع إنجليزي LTR.
- الزرار العايم بيتحرك مع الصفحة (`position:fixed`)، وبيتحط تحت على اليمين. لو عندك زرار تاني في نفس المكان، غيّر `bottom`/`right` في `.chat-bubble`.
- الخطوط المستخدمة: Changa + IBM Plex Sans Arabic. لو مش موجودة على موقعك، البوت هيشتغل بخط النظام — ولو عايز نفس الشكل ضيف:
  ```html
  <link href="https://fonts.googleapis.com/css2?family=Changa:wght@400;600;700&family=IBM+Plex+Sans+Arabic:wght@300;400;600&display=swap" rel="stylesheet">
  ```
- الأصوات الصغيرة (بيب) اختيارية — امسح `beep()` من `bot.js` لو مش عايزها.
