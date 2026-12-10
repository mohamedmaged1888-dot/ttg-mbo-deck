(function(){
"use strict";
var RM = (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) || location.search.indexOf('still=1') > -1;
if (RM) document.documentElement.classList.add('rm');

var Flip = window.Flip;
var stage = document.getElementById('stage');
var cur = 0, step = 0, built = [];

/* ---------- scale ---------- */
var MOB = false;
function isPhone(){
  return window.innerWidth <= 900 && window.innerHeight > window.innerWidth * 1.05;
}
function fit(){
  if (MOB){ stage.style.transform = 'none'; return; }
  var s = Math.min(window.innerWidth/1600, window.innerHeight/900);
  stage.style.transform = 'scale(' + s + ')';
}
function setMode(){
  var m = isPhone();
  if (m === MOB) return;
  MOB = m;
  document.documentElement.classList.toggle('mobile', m);
  if (!m) demobilize();
  fit();
  if (built.length){
    var i = cur; cur = -1; step = 0;
    go(i < 0 ? 0 : i, 1);
  }
  if (MOB) mountMobile();
}
window.addEventListener('resize', function(){ fit(); setMode(); if (MOB) barMetrics(); });
window.addEventListener('orientationchange', function(){ setTimeout(function(){ fit(); setMode(); }, 120); });

function barMetrics(){
  var nav = document.getElementById('nav');
  if (!nav) return;
  var h = Math.round(nav.getBoundingClientRect().height);
  if (h > 0) document.documentElement.style.setProperty('--barh', h + 'px');
}
function mobilize(){
  var els = document.querySelectorAll('.slide *');
  for (var i = 0; i < els.length; i++){
    var el = els[i], st = el.style;
    if (!st) continue;
    if (el.closest && el.closest('.ring')) continue;
    if (!el.__mo) el.__mo = {w: st.width, h: st.height, mw: st.minWidth, fx: st.flex};
    var d = st.display || getComputedStyle(el).display;
    if (d === 'flex' || d === 'grid' || d === 'inline-flex' || d === 'inline-grid') el.classList.add('mcol');
    if (st.width && st.width.indexOf('%') > -1) st.width = 'auto';
    if (st.height && /px$/.test(st.height)) st.height = 'auto';
    if (st.minWidth && /px$/.test(st.minWidth)) st.minWidth = '0';
    if (st.flex && st.flex !== 'none') st.flex = 'none';
  }
}
function demobilize(){
  var els = document.querySelectorAll('.slide *');
  for (var i = 0; i < els.length; i++){
    var el = els[i], o = el.__mo;
    if (!o) continue;
    el.style.width = o.w; el.style.height = o.h; el.style.minWidth = o.mw; el.style.flex = o.fx;
    el.classList.remove('mcol'); el.__mo = null;
  }
}
function mountMobile(){
  var nav = document.getElementById('nav');
  if (nav && !document.getElementById('mnotes')){
    var b = document.createElement('button');
    b.id = 'mnotes'; b.type = 'button'; b.textContent = 'Notes';
    b.onclick = function(){
      var n = document.getElementById('notes');
      n.classList.toggle('open');
      if (n.classList.contains('open')) n.scrollTop = 0;
    };
    nav.appendChild(b);
  }
  mobilize(); barMetrics();
  setTimeout(barMetrics, 120);
  setTimeout(function(){ mobilize(); barMetrics(); }, 600);
}

/* ---------- build ---------- */
function esc(s){ return s == null ? '' : s; }

function chrome(sl, i){
  if (sl.layout === 'hero' || sl.layout === 'section') return '';
  return '<div class="hd"><div class="kick">' + esc(sl.k) + '</div><div class="pg">' +
    String(i+1).padStart(2,'0') + ' / ' + String(SLIDES.length).padStart(2,'0') + '</div></div>';
}
function foot(sl){
  if (sl.layout === 'hero' || sl.layout === 'section') return '';
  var left = sl.src ? '<div class="src">' + sl.src + '</div>' : '<div class="src">' + (sl.foot || 'Management by Objectives · TTG') + '</div>';
  return '<div class="ft">' + left + '<div class="brand"><i></i>TTG</div></div>';
}
function slideHTML(sl, i){
  var cls = 'slide';
  if (sl.layout === 'hero') cls += ' hero';
  if (sl.layout === 'section') cls += ' sec-div';
  var big = (sl.layout === 'section' && sl.n) ? '<div class="big-n">' + sl.n + '</div>' : '';
  var top = (sl.layout === 'hero' || sl.layout === 'section') ? '' : ' top';
  var bg = (sl.layout === 'hero') ? '<div class="gridbg"></div>' : '';
  return '<div class="' + cls + '" id="sl' + i + '" data-i="' + i + '">' + big + bg +
    '<div class="inner">' + chrome(sl, i) +
    '<div class="bd' + (sl.top ? ' top' : '') + '">' + sl.b + '</div>' + foot(sl) + '</div></div>';
}

function build(){
  var html = '';
  for (var i = 0; i < SLIDES.length; i++) html += slideHTML(SLIDES[i], i);
  stage.insertAdjacentHTML('beforeend', html);
  var els = stage.querySelectorAll('.slide');
  for (var j = 0; j < els.length; j++) built[j] = els[j];
  var ov = document.getElementById('ovg'), oh = '';
  for (var k = 0; k < SLIDES.length; k++) {
    oh += '<button data-g="' + k + '"><b>' + String(k+1).padStart(2,'0') + '</b>' +
      (SLIDES[k].ov || SLIDES[k].t || '').replace(/<[^>]+>/g,'') + '</button>';
  }
  ov.innerHTML = oh;
}

/* ---------- steps ---------- */
function stepEls(sl){
  var els = built[cur].querySelectorAll('.st');
  var max = 0;
  for (var i = 0; i < els.length; i++){
    if (!els[i].dataset.s) els[i].dataset.s = String(i+1);
    max = Math.max(max, parseInt(els[i].dataset.s, 10));
  }
  return { els: els, max: max };
}

function revealStep(n, animate){
  var els = built[cur].querySelectorAll('.st');
  for (var i = 0; i < els.length; i++){
    var e = els[i];
    if (parseInt(e.dataset.s, 10) === n){
      e.classList.add('on');
      if (animate && !RM) gsap.fromTo(e, {opacity:0, y:14}, {opacity:1, y:0, duration:.5, ease:'power2.out', delay: i*0.03});
    }
  }
}

/* ---------- enter/leave ---------- */
function resetSlide(i){
  var el = built[i], sl = SLIDES[i];
  var bd = el.querySelector('.bd');
  if (bd) bd.innerHTML = sl.b;
  var els = el.querySelectorAll('.st');
  for (var k = 0; k < els.length; k++) els[k].classList.remove('on');
  var q = el.querySelectorAll('.opt,.bin .it,.po,.mitem');
  for (var m = 0; m < q.length; m++){ q[m].classList.remove('ok','no','on','sel','bad','good','used'); q[m].disabled = false; }
  var fb = el.querySelectorAll('.fb'); for (var f = 0; f < fb.length; f++) fb[f].innerHTML = '';
  var fl = el.querySelectorAll('.flip,.rev'); for (var g = 0; g < fl.length; g++) fl[g].classList.remove('on');
  var ch = el.querySelectorAll('.chip'); for (var c = 0; c < ch.length; c++) ch[c].classList.remove('used','sel','done');
  var sl2 = el.querySelectorAll('.slot'); for (var s2 = 0; s2 < sl2.length; s2++){ sl2[s2].classList.remove('filled'); sl2[s2].innerHTML = '<span class="ph">' + (sl2[s2].dataset.ph||'') + '</span>'; }
  initInts(el, sl);
}

function numMorph(state, text, kick){
  var chip = document.createElement('span');
  chip.className = 'flipnum';
  chip.textContent = text;
  kick.insertBefore(chip, kick.firstChild);
  Flip.from(state, {targets: chip, duration:.8, ease:'power2.inOut', scale:true, absolute:true,
    onComplete:function(){
      gsap.to(chip, {opacity:0, duration:.4, delay:.15, ease:'power1.out',
        onComplete:function(){ if (chip.parentNode) chip.parentNode.removeChild(chip); }});
    }});
}

function titleOf(el){ return el ? el.querySelector('.bd .h1, .bd .h2, .hero .h1') : null; }

function animIn(el, sl, dir, morph, tNew){
  var d = (dir === -1) ? -1 : 1;
  var big = (sl.layout === 'section' || sl.layout === 'hero');
  if (RM){
    gsap.set(el, {opacity:1, x:0, y:0, scale:1, rotationX:0, rotationY:0, z:0});
    if (tNew) gsap.set(tNew, {clearProps:'transform'});
    countUp(); return;
  }
  if (MOB){
    var mtl = gsap.timeline();
    mtl.fromTo(el, {opacity:0, y:26}, {opacity:1, y:0, duration:.34, ease:'power2.out'});
    mtl.add(countUp, .2);
    return;
  }
  var tl = gsap.timeline(); window._tl = tl;
  var nodes = el.querySelectorAll('.bd > *:not(.st), .hero .inner > *'), kids = [];
  for (var i = 0; i < nodes.length; i++){ if (nodes[i] !== tNew) kids.push(nodes[i]); }

  if (morph && tNew){
    /* MORPH: the title is the same element on both slides, so it travels and reshapes */
    gsap.set(el, {opacity:1, x:0, y:0, z:0, rotationX:0, rotationY:0, scale:1});
    tl.add(Flip.from(morph, {targets: tNew, duration:.72, ease:'power2.inOut', scale:true, absolute:true,
      onComplete:function(){ gsap.set(tNew, {clearProps:'transform'}); }}), 0);
    tl.fromTo(kids, {opacity:0, z:-90, y:18}, {opacity:1, z:0, y:0, duration:.6, ease:'power3.out', stagger:.06}, .12);
  } else if (big){
    /* CAMERA: the plane pushes through depth, layers separate */
    tl.fromTo(el, {opacity:0, z:-820, rotationX:6, scale:.92}, {opacity:1, z:0, rotationX:0, scale:1, duration:.85, ease:'power3.out'});
    tl.fromTo(kids, {opacity:0, z:-170, y:26}, {opacity:1, z:0, y:0, duration:.7, ease:'power2.out', stagger:.08}, .18);
  } else {
    /* DEPTH: the page turns in on a shallow axis */
    tl.fromTo(el, {opacity:0, rotationY:10*d, z:-300, x:40*d}, {opacity:1, rotationY:0, z:0, x:0, duration:.62, ease:'power3.out'});
    tl.fromTo(kids, {opacity:0, z:-70, y:18}, {opacity:1, z:0, y:0, duration:.55, ease:'power2.out', stagger:.05}, .12);
  }
  tl.add(countUp, .3);
}

function countUp(){
  var el = built[cur];
  var ns = el.querySelectorAll('[data-count]');
  for (var i = 0; i < ns.length; i++){
    (function(n){
      var to = parseFloat(n.dataset.count), dec = (n.dataset.dec|0), pre = n.dataset.pre||'', suf = n.dataset.suf||'';
      if (RM){ n.textContent = pre + to.toFixed(dec) + suf; return; }
      var o = {v:0};
      gsap.to(o, {v:to, duration:1.5, ease:'power2.out', onUpdate:function(){
        n.textContent = pre + o.v.toFixed(dec) + suf;
      }});
    })(ns[i]);
  }
  var bars = el.querySelectorAll('.bars .fill[data-h]');
  for (var b = 0; b < bars.length; b++){ bars[b].style.height = '0%'; }
  setTimeout(function(){
    for (var b2 = 0; b2 < bars.length; b2++) bars[b2].style.height = bars[b2].dataset.h + '%';
  }, 260);
}

function go(n, dir){
  n = Math.max(0, Math.min(SLIDES.length - 1, n));
  if (n === cur && built.length) return;
  var old = built[cur];
  var morph = null, tNew = null, numState = null, numText = '', numKick = null;
  if (!RM && old){
    var tOld = titleOf(old); tNew = titleOf(built[n]);
    if (tOld && tNew && tOld.textContent.replace(/\s+/g,' ').trim() && tNew.textContent.replace(/\s+/g,' ').trim()){
      tOld.setAttribute('data-flip-id','ttl'); tNew.setAttribute('data-flip-id','ttl');
      morph = Flip.getState(tOld);
    } else { tNew = null; }
    var bn = old.querySelector('.big-n'), kick = built[n].querySelector('.hd .kick');
    if (bn && kick && bn.textContent.trim()){
      numState = Flip.getState(bn); numText = bn.textContent.trim(); numKick = kick;
    }
  }
  if (old){ old.classList.remove('active'); gsap.set(old, {clearProps:'all'}); }
  cur = n; step = 0;
  var el = built[cur];
  el.classList.add('active');
  resetSlide(cur);
  animIn(el, SLIDES[cur], dir, morph, tNew);
  if (numState && numKick) numMorph(numState, numText, numKick);
  document.getElementById('bar').firstElementChild.style.width = ((cur+1)/SLIDES.length*100) + '%';
  document.getElementById('notes-body').innerHTML = '<h5>Speaker notes · ' + (cur+1) + ' · ' + (SLIDES[cur].ov||'').replace(/<[^>]+>/g,'') + '</h5>' + (SLIDES[cur].notes || '<p>No notes for this slide.</p>');
  document.getElementById('notes-body').scrollTop = 0;
  if (MOB){
    window.scrollTo(0, 0);
    var np = document.getElementById('notes'); if (np) np.classList.remove('open');
  }
  try { history.replaceState(null,'','#s=' + (cur+1)); } catch(e){}
}

function next(){
  var s = stepEls(SLIDES[cur]);
  if (step < s.max){ step++; revealStep(step, true); return; }
  if (cur < SLIDES.length - 1) go(cur + 1, 1);
}
function prev(){
  if (step > 0){
    var els = built[cur].querySelectorAll('.st');
    for (var i = 0; i < els.length; i++){ if (parseInt(els[i].dataset.s,10) >= step) els[i].classList.remove('on'); }
    step--; return;
  }
  if (cur > 0){
    go(cur - 1, -1);
    var s = stepEls(SLIDES[cur]);
    step = s.max;
    for (var j = 0; j < s.els.length; j++) s.els[j].classList.add('on');
  }
}
function replay(){ var i = cur; built[i].classList.remove('active'); cur = -1; go(i, 1); }

/* ---------- interactions ---------- */
function initInts(el, sl){
  var t = el.dataset ? null : null;

  // quiz
  el.querySelectorAll('.quiz').forEach(function(q){
    var ans = parseInt(q.dataset.a, 10), fb = q.parentNode.querySelector('.fb');
    q.querySelectorAll('.opt').forEach(function(o, i){
      o.onclick = function(){
        if (q.dataset.done) return; q.dataset.done = '1';
        q.querySelectorAll('.opt').forEach(function(x, xi){
          x.disabled = true;
          if (xi === ans) x.classList.add('ok');
        });
        if (i !== ans) o.classList.add('no');
        if (fb) fb.innerHTML = (i === ans ? '<b>Correct.</b> ' : '<b>Not quite.</b> ') + (q.dataset.fb || '');
        if (!RM) gsap.fromTo(fb, {opacity:0, y:6}, {opacity:1, y:0, duration:.35});
      };
    });
    delete q.dataset.done;
  });

  // sort
  el.querySelectorAll('.sort').forEach(function(s){
    var sel = null;
    s.querySelectorAll('.chip').forEach(function(c){
      c.onclick = function(){
        if (c.classList.contains('used')) return;
        s.querySelectorAll('.chip').forEach(function(x){ x.classList.remove('sel'); });
        c.classList.add('sel'); sel = c;
      };
    });
    s.querySelectorAll('.bin').forEach(function(b){
      b.onclick = function(){
        if (!sel) return;
        var it = document.createElement('div');
        it.className = 'it'; it.textContent = sel.textContent.trim();
        it.dataset.ok = (sel.dataset.bin === b.dataset.bin) ? '1' : '0';
        it.onclick = function(){ it.remove(); sel.classList.remove('used'); };
        b.querySelector('.drop').appendChild(it);
        sel.classList.add('used'); sel.classList.remove('sel'); sel = null;
      };
    });
    var ck = s.querySelector('.check');
    if (ck) ck.onclick = function(){
      var its = s.querySelectorAll('.bin .it');
      its.forEach(function(it){ it.classList.add(it.dataset.ok === '1' ? 'good' : 'bad'); });
      var fb = s.parentNode.querySelector('.fb');
      var bad = s.querySelectorAll('.bin .it.bad').length;
      if (fb) fb.innerHTML = bad === 0 ? '<b>All in the right place.</b> ' + (s.dataset.fb||'') :
        '<b>' + bad + ' misplaced.</b> The red ones belong somewhere else - move them by clicking.';
      its.forEach(function(it){ if (it.dataset.ok === '0'){ it.onclick = function(){ it.remove(); }; } });
    };
  });

  // builder
  el.querySelectorAll('.builder').forEach(function(bd){
    var slots = bd.querySelectorAll('.slot'), pool = bd.querySelector('.pool');
    function fill(){
      var nextEmpty = null;
      slots.forEach(function(s){ if (!nextEmpty && !s.classList.contains('filled')) nextEmpty = s; });
      return nextEmpty;
    }
    pool.querySelectorAll('.chip').forEach(function(c){
      c.onclick = function(){
        var s = fill(); if (!s) return;
        s.innerHTML = c.textContent.trim(); s.classList.add('filled'); s.classList.remove('empty');
        s.dataset.v = c.textContent.trim();
        c.classList.add('used');
      };
    });
    slots.forEach(function(s){
      s.onclick = function(){
        if (!s.classList.contains('filled')) return;
        var txt = s.dataset.v;
        s.innerHTML = '<span class="ph">' + (s.dataset.ph||'') + '</span>';
        s.classList.remove('filled'); s.classList.add('empty'); delete s.dataset.v;
        pool.querySelectorAll('.chip').forEach(function(c){ if (c.textContent.trim() === txt && c.classList.contains('used')) c.classList.remove('used'); });
      };
    });
  });

  // flip / reveal
  el.querySelectorAll('.flip, .rev').forEach(function(f){ f.onclick = function(){ f.classList.toggle('on'); }; });

  // poll
  el.querySelectorAll('.poll').forEach(function(p){
    p.querySelectorAll('.po').forEach(function(o){
      o.onclick = function(){
        p.querySelectorAll('.po').forEach(function(x){ x.classList.remove('on'); x.querySelector('.fill').style.width = '0'; });
        o.classList.add('on');
        o.querySelector('.fill').style.width = (o.dataset.v||'50') + '%';
      };
    });
  });

  // match
  el.querySelectorAll('.matchwrap').forEach(function(m){
    var selL = null;
    var left = m.querySelectorAll('.mcol:first-child .mitem');
    var right = m.querySelectorAll('.mcol:last-child .mitem');
    left.forEach(function(l){ l.onclick = function(){ left.forEach(function(x){ x.classList.remove('sel'); }); l.classList.add('sel'); selL = l; }; });
    right.forEach(function(r){
      r.onclick = function(){
        if (!selL) return;
        if (selL.dataset.pair === r.dataset.pair){ selL.classList.add('ok'); r.classList.add('ok'); selL.classList.remove('sel'); selL = null; }
        else { r.classList.add('shake'); setTimeout(function(){ r.classList.remove('shake'); }, 420); }
      };
    });
  });

  // timer
  el.querySelectorAll('.timerwrap').forEach(function(tw){
    var mins = parseFloat(tw.dataset.min || '30');
    var total = mins * 60, left = total, iv = null;
    var C = 2 * Math.PI * 176;
    var circ = tw.querySelector('.ring circle.p');
    circ.setAttribute('stroke-dasharray', C);
    var dg = tw.querySelector('.t'), ring = tw.querySelector('.ring');
    function paint(){
      var m = Math.floor(left / 60), s = left % 60;
      dg.textContent = m + ':' + String(s).padStart(2,'0');
      circ.setAttribute('stroke-dashoffset', C * (1 - left / total));
      ring.classList.toggle('done', left === 0);
    }
    function stop(){ clearInterval(iv); iv = null; }
    tw.querySelector('[data-act=start]').onclick = function(){
      if (iv) return; if (left === 0) left = total;
      iv = setInterval(function(){ left--; paint(); if (left <= 0){ stop(); } }, 1000);
    };
    tw.querySelector('[data-act=pause]').onclick = stop;
    tw.querySelector('[data-act=reset]').onclick = function(){ stop(); left = total; paint(); };
    paint();
  });
}

/* ---------- keyboard ---------- */
document.addEventListener('keydown', function(e){
  var k = e.key;
  if (k === 'ArrowRight' || k === ' ' || k === 'PageDown' || k === 'Enter'){ e.preventDefault(); next(); }
  else if (k === 'ArrowLeft' || k === 'PageUp'){ e.preventDefault(); prev(); }
  else if (k === 'Home'){ e.preventDefault(); go(0, 1); }
  else if (k === 'End'){ e.preventDefault(); go(SLIDES.length - 1, 1); }
  else if (k === 'o' || k === 'O'){ document.getElementById('ov').classList.toggle('open'); }
  else if (k === 'Escape'){ document.getElementById('ov').classList.remove('open'); document.getElementById('notes').classList.remove('open'); }
  else if (k === 's' || k === 'S'){ document.getElementById('notes').classList.toggle('open'); }
  else if (k === 'f' || k === 'F'){ if (!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen(); }
  else if (k === 'r' || k === 'R'){ replay(); }
});

/* ---------- touch ---------- */
var tx = 0, ty = 0;
document.addEventListener('touchstart', function(e){ tx = e.changedTouches[0].clientX; ty = e.changedTouches[0].clientY; }, {passive:true});
document.addEventListener('touchend', function(e){
  var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
  if (Math.abs(dx) < 45 || Math.abs(dy) > 60) return;
  if (dx < 0) next(); else prev();
}, {passive:true});

/* ---------- buttons ---------- */
document.getElementById('ovg').addEventListener('click', function(e){
  var b = e.target.closest('button'); if (!b) return;
  document.getElementById('ov').classList.remove('open');
  go(parseInt(b.dataset.g, 10), 1);
});

/* ---------- pointer depth on cards ---------- */
(function(){
  if (RM) return;
  stage.addEventListener('pointermove', function(e){
    var sl = built[cur]; if (!sl) return;
    var cards = sl.querySelectorAll('.card');
    for (var i = 0; i < cards.length && i < 14; i++){
      var c = cards[i], r = c.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      var cx = (e.clientX - r.left)/r.width - .5, cy = (e.clientY - r.top)/r.height - .5;
      if (Math.abs(cx) < .7 && Math.abs(cy) < .7){
        gsap.to(c, {rotationY:cx*7, rotationX:-cy*7, z:16, transformPerspective:900, duration:.45, ease:'power2.out', overwrite:'auto'});
      } else if (c._tilt){
        gsap.to(c, {rotationY:0, rotationX:0, z:0, duration:.55, ease:'power2.out', overwrite:'auto'});
      }
      c._tilt = 1;
    }
  }, {passive:true});
})();

window.__deck = {go:function(n,d){go(n,d);}, cur:function(){return cur;}, built:function(){return built;}};

/* ---------- touch navigation ---------- */
(function(){
  var y0 = null, x0 = null;
  document.addEventListener('touchstart', function(e){
    if (!MOB || e.touches.length !== 1) return;
    y0 = e.touches[0].clientY; x0 = e.touches[0].clientX;
  }, {passive:true});
  document.addEventListener('touchend', function(e){
    if (!MOB || y0 === null) return;
    var t = e.changedTouches[0], dy = t.clientY - y0, dx = t.clientX - x0;
    y0 = null; x0 = null;
    if (Math.abs(dy) < 70 || Math.abs(dx) > Math.abs(dy)) return;
    var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    var atTop = window.scrollY <= 8;
    if (dy < 0 && atBottom) next();
    else if (dy > 0 && atTop) prev();
  }, {passive:true});
})();

/* ---------- boot ---------- */
build();
MOB = isPhone();
document.documentElement.classList.toggle('mobile', MOB);
fit();
if (MOB) mountMobile();
var m = /#s=(\d+)/.exec(location.hash);
var start = m ? Math.max(0, Math.min(SLIDES.length-1, parseInt(m[1],10)-1)) : 0;
cur = -1;
go(start, 1);
})();
