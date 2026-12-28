(function(){var all=function(q,el){return (el||document).querySelectorAll(q)};
if('IntersectionObserver' in window){document.documentElement.classList.add('xjs');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});all('.r').forEach(function(e){io.observe(e)})}
all('.x-prev,.x-next').forEach(function(b){b.onclick=function(){var s=b.closest('.x-in').querySelector('.x-slider');s.scrollBy({left:(b.className==='x-next'?1:-1)*384,behavior:'smooth'})}});
all('.x-tabs').forEach(function(t){var bs=all('nav button',t),ps=all('.x-pane',t);bs.forEach(function(b,i){b.onclick=function(){bs.forEach(function(x,j){x.classList.toggle('on',i===j);ps[j].classList.toggle('on',i===j)})}})});
var p=document.querySelector('.x-progress');if(p)addEventListener('scroll',function(){p.style.width=scrollY/(document.body.scrollHeight-innerHeight)*100+'%'})})();
/* Forms: no form server on this site, so open a pre-filled email instead */
addEventListener('submit',function(e){var f=e.target;if(!f.matches('.contact-form,.newsletters-form'))return;
e.preventDefault();e.stopImmediatePropagation();
var lines=[],seen={};new FormData(f).forEach(function(v,k){if(v&&k.indexOf('cf-')!==0){lines.push(k.replace(/-/g,' ')+': '+v);seen[k]=1}});
var news=f.matches('.newsletters-form');
location.href='mailto:info@mychinawala.com?subject='+encodeURIComponent(news?'Newsletter signup':'Website enquiry')+'&body='+encodeURIComponent(lines.join('\n'));
var n=f.querySelector('.x-mailnote');if(!n){n=document.createElement('p');n.className='x-mailnote';n.setAttribute('role','status');f.appendChild(n)}
n.textContent='Your email app should open. Press send there to finish, or write to info@mychinawala.com.'},true);
