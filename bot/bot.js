/* ============================================================
   Opaida Bot — standalone chat widget (logic)
   Files: bot.css + bot.js + the markup inside index.html
   ============================================================
   How it answers:
   1. If workerUrl is set, the widget asks the AI through your own
      proxy (see worker-example.js). The API key lives on the worker,
      never in this file.
   2. If the worker is unreachable or workerUrl is still the
      placeholder, it falls back to the canned replies below.
   ============================================================ */
(function () {
  'use strict';

  var CONFIG = {
    /* Paste your deployed Cloudflare Worker URL here. */
    workerUrl: 'https://REPLACE-WITH-YOUR-WORKER-URL.workers.dev',

    /* Short memory of the conversation sent with each question. */
    maxHistory: 8,

    /* The bot's personality and facts. Edit freely. */
    systemPrompt: `إنت بوت مساعد على موقع عبيدة مزيد (Opaida Mazed)، مصمم جرافيك وصانع محتوى ومطور مواقع.
رد باللهجة المصرية، بشكل ودود ومختصر (2-4 جمل عادةً).
خدماته: تصميم جرافيك ولوجوهات وهوية بصرية، تصميم مواقع ويب، مونتاج فيديو.
الأسعار التقريبية: لوجو من 200 جنيه، تصاميم تعليمية من 200 جنيه، هوية بصرية كاملة من 900 جنيه، موقع ويب من 2000 جنيه، المونتاج حسب المدة والتعقيد.
مواعيد التسليم: لوجو 2-3 أيام، موقع ويب 5-14 يوم، هوية بصرية 5-7 أيام، مونتاج 1-3 أيام.
للتواصل المباشر أو تفاصيل أكتر، حوّل العميل على واتساب: https://wa.me/201223093974
لو حد سأل حاجة برة نطاق الخدمات دي، رد بلطف وارجعه لموضوع الخدمات أو التواصل على واتساب.`,

    /* Used by the quick buttons and whenever the AI is unreachable. */
    replies: {
      welcome: 'أهلاً بيك! 👋 أنا بوت عبيدة، هساعدك تعرف أكتر عن خدماتي وأسعاري. اختار من القائمة أو اكتب سؤالك مباشرة 👇',
      'خدمات': 'خدماتي بتشمل 3 مجالات رئيسية:<br>🎨 <b>الجرافيك ديزاين</b> — لوجوهات، هوية بصرية، سوشيال ميديا<br>💻 <b>تصميم الويب</b> — مواقع احترافية لأي مجال<br>🎬 <b>مونتاج الفيديو</b> — إعلانات، ريلز، فيديوهات تعليمية',
      'أسعار': '💰 الأسعار بتتحدد على حسب المشروع:<br>• لوجو: من 200 جنيه<br>• تصاميم تعليمية: من 200 جنيه<br>• هوية بصرية كاملة: من 900 جنيه<br>• موقع ويب: من 2000 جنيه<br>• مونتاج: حسب المدة والتعقيد<br><br>للتسعير الدقيق كلمني على واتساب! 👇<br><a href="https://wa.me/201223093974" target="_blank" style="color:inherit">wa.me/201223093974</a>',
      'تسليم': '⏰ مواعيد التسليم:<br>• لوجو: 2-3 أيام<br>• موقع ويب: 5-14 يوم<br>• هوية بصرية: 5-7 أيام<br>• مونتاج: 1-3 أيام<br><br>بلتزم بالمواعيد دايماً ✅',
      'تواصل': '📞 تواصل معايا مباشرة:<br><a href="https://wa.me/201223093974" target="_blank" style="color:inherit">واتساب: 01223093974 👋</a><br><br>أنا هرد عليك في أقرب وقت!'
    }
  };

  var chatReady = false;
  var chatHistory = [];

  /* ---------- tiny UI sounds (optional, safe to delete) ---------- */
  var AC;
  function beep(freq, dur, vol) {
    try {
      if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
      var o = AC.createOscillator(), g = AC.createGain();
      o.connect(g); g.connect(AC.destination);
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(vol || .08, AC.currentTime);
      g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + dur);
      o.start(); o.stop(AC.currentTime + dur);
    } catch (e) {}
  }
  function playClick() { beep(700, .09, .07); }
  function playSuccess() { [440, 554, 659, 880].forEach(function (f, i) { setTimeout(function () { beep(f, .18, .12); }, i * 90); }); }

  /* ---------- open / close ---------- */
  function toggleChat() {
    var box = document.getElementById('chatBox');
    if (!box) return;
    if (box.classList.contains('open')) closeChat(); else openChat();
  }
  function openChat() {
    var box = document.getElementById('chatBox');
    if (!box) return;
    box.classList.add('open');
    var badge = document.getElementById('chatBadge');
    if (badge) badge.style.display = 'none';
    if (!chatReady) initChat();
  }
  function closeChat() {
    var box = document.getElementById('chatBox');
    if (box) box.classList.remove('open');
  }

  /* ---------- fake connection screen ---------- */
  function initChat() {
    var steps = ['cs1', 'cs2', 'cs3'], fill = document.getElementById('pbFill'), i = 0;
    var iv = setInterval(function () {
      if (i < steps.length) {
        var el = document.getElementById(steps[i]);
        if (el) el.classList.add('done');
        if (fill) fill.style.width = ((i + 1) / steps.length * 100) + '%';
        i++;
      } else {
        clearInterval(iv);
        setTimeout(function () {
          var load = document.getElementById('chatLoad');
          if (load) load.classList.add('hide');
          chatReady = true;
          addMsg('bot', CONFIG.replies.welcome);
          playSuccess();
        }, 400);
      }
    }, 850);
  }

  /* ---------- messages ---------- */
  function addMsg(from, html) {
    var m = document.getElementById('chatMsgs');
    if (!m) return;
    var d = document.createElement('div');
    d.className = 'msg ' + from;
    var now = new Date();
    var timeStr = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    d.innerHTML = (from === 'bot' ? '<div class="msg-av">🤖</div>' : '') +
      '<div><div class="msg-bub">' + html + '</div><span class="msg-time">' + timeStr + '</span></div>' +
      (from === 'user' ? '<div class="msg-av">👤</div>' : '');
    m.appendChild(d);
    m.scrollTop = m.scrollHeight;
  }
  function showTyping() {
    hideTyping();
    var m = document.getElementById('chatMsgs');
    if (!m) return;
    var d = document.createElement('div');
    d.className = 'msg bot';
    d.id = 'typingIndicator';
    d.innerHTML = '<div class="msg-av">🤖</div><div><div class="msg-bub"><div class="typing-dots"><span></span><span></span><span></span></div></div></div>';
    m.appendChild(d);
    m.scrollTop = m.scrollHeight;
  }
  function hideTyping() {
    var t = document.getElementById('typingIndicator');
    if (t) t.remove();
  }

  /* ---------- AI call through your worker ---------- */
  function workerReady() {
    return CONFIG.workerUrl && CONFIG.workerUrl.indexOf('REPLACE-WITH') === -1;
  }

  function askAI(userText) {
    showTyping();
    if (!workerReady()) { hideTyping(); fallbackReply(userText); return; }
    fetch(CONFIG.workerUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'system', content: CONFIG.systemPrompt }]
          .concat(chatHistory.slice(-CONFIG.maxHistory))
          .concat([{ role: 'user', content: userText }])
      })
    }).then(function (res) {
      if (!res.ok) throw new Error('bad response ' + res.status);
      return res.json();
    }).then(function (data) {
      var reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
      if (!reply) throw new Error('empty reply');
      hideTyping();
      chatHistory.push({ role: 'user', content: userText }, { role: 'assistant', content: reply });
      addMsg('bot', reply.replace(/\n/g, '<br>'));
      playSuccess();
    }).catch(function () {
      hideTyping();
      fallbackReply(userText);
    });
  }

  function fallbackReply(t) {
    var l = String(t).toLowerCase();
    var r = 'شكراً على رسالتك! 😊 تواصل معايا مباشرة:<br><a href="https://wa.me/201223093974" target="_blank" style="color:inherit">wa.me/201223093974</a>';
    if (/خدم|عمل|شغل/.test(l)) r = CONFIG.replies['خدمات'];
    else if (/سعر|كام|تكلف|فلوس/.test(l)) r = CONFIG.replies['أسعار'];
    else if (/تسليم|وقت|متى|مدة/.test(l)) r = CONFIG.replies['تسليم'];
    else if (/تواصل|واتساب|تليفون|رقم/.test(l)) r = CONFIG.replies['تواصل'];
    addMsg('bot', r);
    playSuccess();
  }

  /* ---------- quick buttons + free text ---------- */
  var LABELS = { 'خدمات': '🎨 الخدمات', 'أسعار': '💰 الأسعار', 'تسليم': '⏰ التسليم', 'تواصل': '📞 تواصل' };

  function qSend(k) {
    addMsg('user', LABELS[k] || k);
    playClick();
    setTimeout(function () {
      addMsg('bot', CONFIG.replies[k] || 'اكتب سؤالك وأنا هرد! 😊');
      playSuccess();
    }, 650);
  }

  function sendMsg() {
    var inp = document.getElementById('chatInp');
    if (!inp) return;
    var t = inp.value.trim();
    if (!t) return;
    addMsg('user', t);
    inp.value = '';
    playClick();
    askAI(t);
  }

  /* ---------- wire up ---------- */
  function boot() {
    var bubble = document.getElementById('chatBubble');
    var closeBtn = document.getElementById('chatCloseBtn');
    if (bubble) bubble.addEventListener('click', toggleChat);
    if (closeBtn) closeBtn.addEventListener('click', closeChat);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeChat();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  /* The markup calls these from inline onclick attributes. */
  window.toggleChat = toggleChat;
  window.openChat = openChat;
  window.closeChat = closeChat;
  window.sendMsg = sendMsg;
  window.qSend = qSend;
  window.OpaidaBot = { open: openChat, close: closeChat, toggle: toggleChat, config: CONFIG };
})();
