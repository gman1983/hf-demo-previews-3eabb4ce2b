
document.querySelectorAll('.menu-toggle').forEach(function(b){b.addEventListener('click',function(){var n=document.querySelector('.nav');var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var d=f.querySelector('.form-done');if(d){d.style.display='block'}f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true})})});

function fmt(n){return '£'+n.toFixed(2)}
var KEY='ems_demo_basket';
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function setCount(n){document.querySelectorAll('.bc').forEach(function(s){s.textContent=n})}
function recalc(){var rows=document.querySelectorAll('.b-row');if(!document.getElementById('sub'))return;var sub=0,c=0,st={};rows.forEach(function(r){var q=+r.querySelector('.q').textContent,p=+r.dataset.price;r.querySelector('.lt').textContent=fmt(q*p);sub+=q*p;c+=q;st[r.dataset.id]=q});
var del=(c===0)?0:(sub>=40?0:3.95);document.getElementById('sub').textContent=fmt(sub);document.getElementById('del').textContent=c===0?'–':(del?fmt(del):'Free');document.getElementById('tot').textContent=fmt(sub+del);
var em=document.getElementById('empty');if(em)em.hidden=c!==0;setCount(c);save(st)}
(function(){var rows=document.querySelectorAll('.b-row');if(!rows.length){var s=load();if(s){var t=0;for(var k in s)t+=+s[k]||0;setCount(t)}return}
var s=load();if(s){rows.forEach(function(r){if(r.dataset.id in s){var v=+s[r.dataset.id];if(v>0)r.querySelector('.q').textContent=v;else r.remove()}else{r.remove()}})}
document.querySelectorAll('.b-row').forEach(function(r){r.querySelectorAll('button[data-d]').forEach(function(b){b.addEventListener('click',function(){var q=r.querySelector('.q');var v=Math.max(1,+q.textContent+(+b.dataset.d));q.textContent=v;recalc()})});
var rm=r.querySelector('.rm');if(rm)rm.addEventListener('click',function(){r.remove();recalc()})});recalc()})();
document.querySelectorAll('[data-demo-msg]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();var m=document.getElementById(b.dataset.demoMsg);if(m)m.style.display='block'})});
document.querySelectorAll('.qty-pick button').forEach(function(b){if(b.closest('.b-row'))return;b.addEventListener('click',function(){var s=b.parentNode.querySelector('span');s.textContent=Math.max(1,+s.textContent+(+b.dataset.d))})});
