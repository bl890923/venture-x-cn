/* v12 企业门户交互：幻灯、栏目树、表单、问答 */
(function () {
  'use strict';

  var hero = document.querySelector('.hero');
  if (hero) {
    var track = hero.querySelector('.hero-track');
    var slides = [].slice.call(hero.querySelectorAll('.slide'));
    var thumbs = [].slice.call(hero.querySelectorAll('.hero-thumbs button'));
    var bar = hero.querySelector('.hero-bar i');
    var cur = hero.querySelector('.hero-count b');
    var i = 0, timer = null, DELAY = 7000;

    function paint() {
      track.style.transform = 'translateX(' + (-i * 100) + '%)';
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      thumbs.forEach(function (t, k) { t.classList.toggle('on', k === i); });
      if (cur) { cur.textContent = ('0' + (i + 1)).slice(-2); }
      if (bar) {
        bar.classList.remove('on');
        void bar.offsetWidth;
        bar.classList.add('on');
      }
    }
    function go(n) { i = (n + slides.length) % slides.length; paint(); }
    function play() { clearInterval(timer); timer = setInterval(function () { go(i + 1); }, DELAY); }
    paint(); play();
    thumbs.forEach(function (t, k) { t.addEventListener('click', function () { go(k); play(); }); });
    hero.addEventListener('mouseenter', function () { clearInterval(timer); });
    hero.addEventListener('mouseleave', play);
    var x0 = null;
    hero.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      if (x0 === null) { return; }
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 44) { go(i + (dx < 0 ? 1 : -1)); play(); }
      x0 = null;
    }, { passive: true });
  }

  /* 移动端栏目树 */
  var tg = document.querySelector('.tree-toggle');
  var tree = document.querySelector('.side-tree');
  if (tg && tree) {
    tg.addEventListener('click', function () {
      var open = tree.classList.toggle('open');
      tg.setAttribute('aria-expanded', open ? 'true' : 'false');
      tg.querySelector('b').textContent = open ? '收起栏目' : '展开栏目';
    });
  }

  /* 表单校验 */
  var form = document.querySelector('form.js-form');
  if (form) {
    var msg = form.querySelector('.form-msg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      [].slice.call(form.querySelectorAll('.field')).forEach(function (f) {
        f.classList.remove('err');
        var el = f.querySelector('input,select,textarea');
        if (!el || !el.required) { return; }
        var v = (el.value || '').trim();
        var ok = v.length > 0;
        if (ok && el.name === 'tel') { ok = /^1[3-9]\d{9}$/.test(v); }
        if (ok && el.name === 'name') { ok = v.length >= 2; }
        if (!ok) {
          f.classList.add('err');
          if (!bad) { bad = el; }
        }
      });
      if (bad) {
        msg.className = 'form-msg bad';
        msg.textContent = '请检查：' + (bad.dataset.label || '必填项') + '（手机号请填 11 位）';
        bad.focus();
        return;
      }
      msg.className = 'form-msg ok';
      msg.textContent = '已提交，工作日 30 分钟内由受理台回电；急件请直接拨 400-999-0004。';
      form.reset();
    });
  }

  /* 问答同组互斥 */
  document.querySelectorAll('.faq').forEach(function (box) {
    box.addEventListener('toggle', function (e) {
      if (e.target.open) {
        [].slice.call(box.querySelectorAll('details')).forEach(function (d) {
          if (d !== e.target) { d.open = false; }
        });
      }
    }, true);
  });
})();
