/* Touch navigation, reading mode and viewport changes. */
(function(){
 const btn=document.createElement('button');btn.textContent='Đọc chữ lớn';btn.className='wa-mobile-toggle';btn.style.display='none';document.querySelectorAll('.tool-group')[1].append(btn);
 function sync(){btn.style.display=mobile()?'':'none';btn.textContent=get('mobileReading','0')==='1'?'Vừa trang':'Đọc chữ lớn';}
 btn.onclick=()=>{const on=get('mobileReading','0')!=='1';put('mobileReading',on?'1':'0');book.classList.toggle('wa-reading',on);fitPages();sync();};
 let start=null;
 book.addEventListener('touchstart',e=>{start=null;if(!mobile()||busy||e.touches.length!==1||book.classList.contains('wa-reading')||e.target.closest('button,a,input,select,textarea,summary,details,canvas,.term-tip,[data-tip],.wa-widget'))return;const t=e.touches[0];start={x:t.clientX,y:t.clientY};},{passive:true});
 book.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;start=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.7&&!window.getSelection().toString())step(dx<0?1:-1);},{passive:true});
 book.addEventListener('touchcancel',()=>{start=null;},{passive:true});
 let timer;function update(){clearTimeout(timer);timer=setTimeout(()=>{sync();if(!busy)fitPages();},120);}
 window.addEventListener('resize',update);if(window.visualViewport)window.visualViewport.addEventListener('resize',update);sync();
})();
