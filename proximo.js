/* Prasy · botones de lo que viene: el video corre solo a la vista y, al tocar, dice que aún no abre */
(()=>{'use strict';const B=[...document.querySelectorAll('.prx')],q=()=>document.documentElement.classList.contains('quieto');if(!B.length)return;
const O='IntersectionObserver'in window&&new IntersectionObserver(L=>L.forEach(e=>{const v=e.target.querySelector('video');if(!v)return;if(e.isIntersecting&&!q()){if(!v.src)v.src=v.dataset.src;const p=v.play();if(p)p.catch(()=>{})}else v.pause()}),{rootMargin:'120px'});
B.forEach(b=>{let t=0;O&&O.observe(b);b.addEventListener('click',()=>{clearTimeout(t);b.classList.add('toca');t=setTimeout(()=>{b.classList.remove('toca')},2600)})})})();
