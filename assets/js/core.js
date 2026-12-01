/* Shared helpers exposed on window.LB for the other scripts. */
(function(){
  'use strict';
  var LB = window.LB = window.LB || {};

  LB.cfg = window.LB_CONFIG || {};
  LB.$ = function(s,c){return (c||document).querySelector(s)};
  LB.$$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  // Analytics: pushes to the GTM dataLayer and Meta Pixel when present
  LB.track = function(name, data){
    try{ (window.dataLayer = window.dataLayer || []).push(Object.assign({event:name}, data||{})); }catch(e){}
    try{ if (window.fbq) window.fbq(name==='lead_submit' ? 'track' : 'trackCustom', name==='lead_submit' ? 'Lead' : name, data||{}); }catch(e){}
  };

  // Footer privacy link
  if (LB.cfg.privacyUrl){ var pl = LB.$('#privacy-link'); pl.href = LB.cfg.privacyUrl; pl.hidden = false; }
})();
