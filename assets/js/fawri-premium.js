/* Presentation only. No account, payment or analytics data is read or transmitted. */
(function(){
  'use strict';
  var home=document.querySelector('.fw-home');
  var toggle=document.querySelector('.fw-theme-toggle');
  if(!home || !toggle){if(toggle)toggle.hidden=true;return;}
  var ar=document.documentElement.lang==='ar';
  var light=false;
  try{light=localStorage.getItem('fawri-home-color')==='light';}catch(e){}
  function update(){
    home.setAttribute('data-fw-theme',light?'light':'dark');
    toggle.setAttribute('aria-pressed',String(light));
    toggle.setAttribute('aria-label',ar?(light?'العودة للوضع الداكن':'عرض الوضع الفاتح'):(light?'Use dark colors':'Use light colors'));
    toggle.querySelector('span').textContent=light?'☾':'☀';
  }
  update();
  toggle.addEventListener('click',function(){light=!light;update();try{localStorage.setItem('fawri-home-color',light?'light':'dark');}catch(e){}});
})();
