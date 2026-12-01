/* Scroll-driven UI: sticky mobile CTA, reveal-on-scroll, scroll-depth tracking. */
(function(LB){
  'use strict';
  var $ = LB.$, $$ = LB.$$;

  // Sticky mobile bar: show after the hero CTA scrolls away; hide near the final form and after submit
  var sticky = $('#sticky'), heroOut = false, formIn = false, stickyOff = false;
  function upd(){ sticky.classList.toggle('show', heroOut && !formIn && !stickyOff); }
  document.addEventListener('lb:lead-submitted', function(){ stickyOff = true; upd(); });

  if ('IntersectionObserver' in window){
    new IntersectionObserver(function(en){ heroOut = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; upd(); }).observe($('.hero .btn'));
    new IntersectionObserver(function(en){ formIn = en[0].isIntersecting; upd(); }, {rootMargin:'0px 0px -20% 0px'}).observe($('#get-mockup'));
    // Reveal-on-scroll
    var io = new IntersectionObserver(function(en){ en.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('in'); io.unobserve(x.target); } }); }, {threshold:.12});
    $$('.rv').forEach(function(el){ io.observe(el); });
  } else { $$('.rv').forEach(function(el){ el.classList.add('in'); }); }

  // Scroll depth (for ad optimisation)
  var marks = [25,50,75,100], hit = {};
  addEventListener('scroll', function(){
    var p = (scrollY + innerHeight) / document.documentElement.scrollHeight * 100;
    marks.forEach(function(m){ if(p >= m && !hit[m]){ hit[m] = 1; LB.track('scroll_depth', {percent:m}); } });
  }, {passive:true});
})(window.LB);
