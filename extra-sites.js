/* المواقع السبعة الجديدة في قسم «المواقع اللي بنيتها» — اتضافت 15 ديسمبر 2026.
   الصور في مجلد thumbs/، والكروت بتتضاف لنفس الشبكة بعد الكروت الخمسة القديمة. */
(function () {
  var extra = [
    { n: '05', u: 'https://g-z-arena.github.io/', t: 'GZ Arena', d: 'ألعاب جماعية أونلاين بلوحة متصدرين', g: 'ألعاب', i: 'thumbs/gz.jpg' },
    { n: '06', u: 'https://creatixstudio1.github.io/', t: 'Creatix Studio', d: 'استوديو تصميم وتطوير ومونتاج', g: 'وكالة', i: 'thumbs/creatix.jpg' },
    { n: '07', u: 'https://moonberry-tool.github.io/', t: 'Moonberry', d: 'أدوات تصميم للمصممين بالعربي والإنجليزي', g: 'أدوات تصميم', i: 'thumbs/moon.jpg' },
    { n: '08', u: 'https://ta3allam-platform.github.io/', t: 'منصة تعلّم', d: 'كورسات مهارات بالعربي', g: 'تعليم', i: 'thumbs/ta3allam.jpg' },
    { n: '09', u: 'https://educationalmediaguidance.github.io/', t: 'توجيه الإعلام التربوي', d: 'إدارة منتزه أول التعليمية', g: 'إعلام تربوي', i: 'thumbs/edu-media.jpg' },
    { n: '10', u: 'https://schoolvoiceteam.github.io/', t: 'جماعة الإذاعة المدرسية', d: 'مدرسة جمال عبد الناصر', g: 'مدرسة', i: 'thumbs/school-radio.jpg' },
    { n: '11', u: 'https://alhuda-ar.github.io/', t: 'ميس نور الهدى', d: 'معلمة لغة عربية للإعدادي والثانوي', g: 'تعليم', i: 'thumbs/alhuda.jpg' }
  ];

  function add() {
    var g = document.getElementById('spGrid');
    if (!g) return;
    extra.forEach(function (s) {
      var a = document.createElement('a');
      a.href = s.u;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'sp-card';
      a.innerHTML = '<img class="sp-thumb" src="' + s.i + '" alt="' + s.t + '" loading="lazy">' +
        '<div class="sp-info"><div class="sp-num">' + s.n + '</div><div class="sp-name">' + s.t + '</div>' +
        '<div class="sp-desc">' + s.d + '</div><span class="sp-tag">' + s.g + '</span></div>';
      g.appendChild(a);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add);
  else add();
})();
