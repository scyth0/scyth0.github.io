(function(){var d=document.documentElement,bs=document.querySelectorAll('.themes button');
function set(t){d.dataset.theme=t;localStorage.setItem('theme',t);bs.forEach(function(b){b.classList.toggle('on',b.dataset.t===t)})}
bs.forEach(function(b){b.onclick=function(){set(b.dataset.t)}});set(d.dataset.theme||'light');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)})})();
