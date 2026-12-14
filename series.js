/* =====================================================================
   NONMEM LEARNING SERIES · LESSON ORDER (series.js)
   ---------------------------------------------------------------------
   This is the ONLY place that decides lesson numbers.
   To add, remove or reorder lessons, edit the LESSONS list below and
   upload this file. Every page then updates itself:
     - "Lesson 01" labels ............ data-lesson-num
     - Previous / Next links ......... data-series-prev / data-series-next
     - Home-page cards and learning
       path: order and numbers ....... data-series-order + data-lesson
     - "Four lessons" / "4 live" .... data-lesson-count
     - Home-page footer lists ........ data-series-list / data-series-planned
   A lesson's number is its position in this list (planned ones count).

   Fields:  key    short id, used in index.html as data-lesson="key"
            file   page file name; leave it out while a lesson is planned
            title  short title for Previous/Next links and footer lists
   Non-ASCII: write \u2013 for an en dash, \u03c9 for omega, \u03c3 for sigma.

   ADDING A NEW LESSON PAGE
   1. Add one line to LESSONS below, in the position you want.
   2. In the new page, write the number as:  Lesson <span data-lesson-num>00</span>
      and put these in its footer "Series" list:
        <li data-series-prev hidden></li><li data-series-next hidden></li>
      then add  <script src="series.js"></script>  right after </footer>.
   3. In index.html add a card (data-lesson="key") inside the lessons list
      and a step inside the learning path, anywhere: they are sorted for you.
   The numbers typed in the HTML are only a fallback if JavaScript is off.
   ===================================================================== */
var LESSONS = [
  { key: 'straight-line', file: 'nonmem_straight_line.html',         title: 'It all starts with a straight line' },
  { key: 'minimization',  file: 'nonmem_minimization_explorer.html', title: 'Minimization Explorer' },
  { key: 'intuition',     file: 'nonmem_estimation_intuition.html',  title: 'Estimation Intuition' },
  { key: 'blq',           file: 'nonmem_blq_tutorial.html',          title: 'BLQ handling, M1\u2013M7' },
  { key: 'variability',                                              title: 'Variability: \u03c9 vs \u03c3' },
  { key: 'uncertainty',                                              title: 'Parameter uncertainty' }
];
/* ======================= END OF LESSON LIST ========================= */

(function () {
  var L = LESSONS, i;
  var WORDS = ['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten',
               'Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen','Twenty'];
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function indexOfKey(k) { for (var j = 0; j < L.length; j++) if (L[j].key === k) return j; return -1; }

  /* which lesson is this page? (works with or without ".html" in the address) */
  var here = decodeURIComponent(location.pathname.split('/').pop() || 'index.html').replace(/\.html?$/i, '');
  var cur = -1;
  for (i = 0; i < L.length; i++) if (L[i].file && L[i].file.replace(/\.html?$/i, '') === here) cur = i;
  var liveCount = L.filter(function (l) { return !!l.file; }).length;

  /* 1. Reorder home-page cards / path steps to match the list */
  all('[data-series-order]').forEach(function (box) {
    var kids = Array.prototype.slice.call(box.children).filter(function (c) { return c.hasAttribute('data-lesson'); });
    kids.sort(function (a, b) {
      var x = indexOfKey(a.getAttribute('data-lesson')), y = indexOfKey(b.getAttribute('data-lesson'));
      return (x < 0 ? 1e6 : x) - (y < 0 ? 1e6 : y);
    });
    var step = parseFloat(box.getAttribute('data-stagger')) || 0;
    kids.forEach(function (c, n) {
      box.appendChild(c);
      if (step) c.style.setProperty('--d', (n * step).toFixed(2) + 's');
    });
  });

  /* 2. Lesson numbers: own key, else nearest data-lesson, else this page */
  all('[data-lesson-num]').forEach(function (el) {
    var k = el.getAttribute('data-lesson-num');
    if (!k) { var host = el.closest('[data-lesson]'); if (host) k = host.getAttribute('data-lesson'); }
    var n = k ? indexOfKey(k) : cur;
    if (n >= 0) el.textContent = pad(n + 1);
  });
  if (cur >= 0) {
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', meta.getAttribute('content').replace(/Lesson \d+/, 'Lesson ' + pad(cur + 1)));
  }

  /* 3. Count of live lessons */
  all('[data-lesson-count]').forEach(function (el) {
    var mode = el.getAttribute('data-lesson-count');
    el.textContent = (mode === 'word' && liveCount < WORDS.length) ? WORDS[liveCount] : String(liveCount);
    if (el.hasAttribute('data-to')) el.setAttribute('data-to', liveCount);
  });

  /* 4. Previous / Next links (skip planned lessons) */
  function link(li, lesson, label) {
    if (!lesson) { li.hidden = true; return; }
    var a = document.createElement('a');
    a.href = lesson.file; a.textContent = label + ': ' + lesson.title;
    li.textContent = ''; li.appendChild(a); li.hidden = false;
  }
  if (cur >= 0) {
    var prev = null, next = null;
    for (i = cur - 1; i >= 0; i--) if (L[i].file) { prev = L[i]; break; }
    for (i = cur + 1; i < L.length; i++) if (L[i].file) { next = L[i]; break; }
    all('[data-series-prev]').forEach(function (li) { link(li, prev, 'Previous'); });
    all('[data-series-next]').forEach(function (li) { link(li, next, 'Next'); });
  }

  /* 5. Home-page footer lists */
  all('[data-series-list]').forEach(function (ul) {
    ul.textContent = '';
    L.forEach(function (l) {
      if (!l.file) return;
      var li = document.createElement('li'), a = document.createElement('a');
      a.href = l.file; a.textContent = l.title; li.appendChild(a); ul.appendChild(li);
    });
  });
  all('[data-series-planned]').forEach(function (ul) {
    ul.textContent = '';
    L.forEach(function (l) {
      if (l.file) return;
      var li = document.createElement('li'); li.textContent = l.title; ul.appendChild(li);
    });
    var col = ul.parentNode; if (col) col.hidden = !ul.children.length;
  });
})();
