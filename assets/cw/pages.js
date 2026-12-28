(function(){var all=function(q,el){return (el||document).querySelectorAll(q)};
if('IntersectionObserver' in window){document.documentElement.classList.add('xjs');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});all('.r').forEach(function(e){io.observe(e)})}
all('.x-prev,.x-next').forEach(function(b){b.onclick=function(){var s=b.closest('.x-in').querySelector('.x-slider');s.scrollBy({left:(b.className==='x-next'?1:-1)*384,behavior:'smooth'})}});
all('.x-tabs').forEach(function(t){var bs=all('nav button',t),ps=all('.x-pane',t);bs.forEach(function(b,i){b.onclick=function(){bs.forEach(function(x,j){x.classList.toggle('on',i===j);ps[j].classList.toggle('on',i===j)})}})});
var p=document.querySelector('.x-progress');if(p)addEventListener('scroll',function(){p.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'})})();
