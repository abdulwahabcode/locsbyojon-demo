(function(){
  var d=document, shot=/[?&]shot=1/.test(location.search);
  var rv=[].slice.call(d.querySelectorAll('.rv'));
  if(shot||!('IntersectionObserver' in window)){
    rv.forEach(function(e){e.classList.add('in')});
    if(shot){var s=d.createElement('style');s.textContent='*{transition:none!important;animation:none!important}';d.head.appendChild(s);}
  }else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -5% 0px'});
    rv.forEach(function(e){io.observe(e)});
  }
  var h=d.querySelector('.site-header');
  function sc(){h.classList.toggle('scrolled',window.scrollY>8)}
  window.addEventListener('scroll',sc,{passive:true});sc();
  var ds=[].slice.call(d.querySelectorAll('.faq details'));
  ds.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)ds.forEach(function(y){if(y!==x)y.open=false})})});
})();
