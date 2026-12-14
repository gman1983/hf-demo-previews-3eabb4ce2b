
document.querySelectorAll('.menu-toggle').forEach(function(b){b.addEventListener('click',function(){var n=document.querySelector('.nav');var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var d=f.querySelector('.form-done');if(d){d.style.display='block'}f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true})})});

function fmt(n){return '£'+n.toFixed(2)}
function recalc(){var rows=document.querySelectorAll('.b-row');if(!rows.length)return;var sub=0,c=0;rows.forEach(function(r){var q=+r.querySelector('.q').textContent,p=+r.dataset.price;r.querySelector('.lt').textContent=fmt(q*p);sub+=q*p;c+=q});document.getElementById('sub').textContent=fmt(sub);var del=sub>=40?0:3.95;document.getElementById('del').textContent=del?fmt(del):'Free';document.getElementById('tot').textContent=fmt(sub+del)}
document.querySelectorAll('.b-row').forEach(function(r){r.querySelectorAll('button[data-d]').forEach(function(b){b.addEventListener('click',function(){var q=r.querySelector('.q');var v=Math.max(1,+q.textContent+(+b.dataset.d));q.textContent=v;recalc()})})});recalc();
document.querySelectorAll('[data-demo-msg]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();var m=document.getElementById(b.dataset.demoMsg);if(m)m.style.display='block'})});
document.querySelectorAll('.qty-pick button').forEach(function(b){if(b.closest('.b-row'))return;b.addEventListener('click',function(){var s=b.parentNode.querySelector('span');s.textContent=Math.max(1,+s.textContent+(+b.dataset.d))})});
