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

/* Header search and account panels use a single focusable trigger each. */
(function(){
  'use strict';
  var triggers=[].slice.call(document.querySelectorAll('[data-fw-dropdown]'));
  if(!triggers.length)return;
  function panelFor(trigger){return document.getElementById(trigger.getAttribute('aria-controls'));}
  function close(trigger){var p=panelFor(trigger);if(p)p.style.display='none';trigger.setAttribute('aria-expanded','false');trigger.parentElement.classList.remove('dropdown-open');}
  triggers.forEach(function(trigger){
    var panel=panelFor(trigger);if(!panel)return;
    trigger.addEventListener('click',function(){
      var wasOpen=trigger.getAttribute('aria-expanded')==='true';
      triggers.forEach(close);
      if(!wasOpen){
        document.querySelectorAll('.header-row-one .dropdown-list').forEach(function(p){p.style.display='none';});
        document.querySelectorAll('.header-row-one .dropdown-toggle.active').forEach(function(p){p.classList.remove('active');});
        trigger.parentElement.classList.add('dropdown-open');
        panel.style.display='block';trigger.setAttribute('aria-expanded','true');
        if(trigger.dataset.fwDropdown==='search'){var input=panel.querySelector('input');if(input)input.focus();}
      }
    });
  });
  document.addEventListener('click',function(e){
    triggers.forEach(function(t){
      var p=panelFor(t);
      if(!t.contains(e.target)&&(!p||!p.contains(e.target)))close(t);
    });
  });
  document.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    triggers.forEach(function(t){if(t.getAttribute('aria-expanded')==='true'){close(t);t.focus();}});
  });
})();
