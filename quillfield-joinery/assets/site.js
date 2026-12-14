
document.querySelectorAll('.menu-toggle').forEach(function(b){b.addEventListener('click',function(){var n=document.querySelector('.nav');var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)})});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var d=f.querySelector('.form-done');if(d){d.style.display='block'}f.querySelectorAll('input,select,textarea,button').forEach(function(x){x.disabled=true})})});
