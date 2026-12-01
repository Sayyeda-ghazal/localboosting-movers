/* UTM / click-id capture, kept for the session so it survives scrolling and reloads. */
(function(LB){
  'use strict';
  var KEYS = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid'];
  var campaign = {};
  try{ campaign = JSON.parse(sessionStorage.getItem('lb_campaign')||'{}'); }catch(e){}
  var qs = new URLSearchParams(location.search);
  KEYS.forEach(function(k){ if(qs.get(k)) campaign[k] = qs.get(k); });
  if(!campaign.referrer && document.referrer) campaign.referrer = document.referrer;
  try{ sessionStorage.setItem('lb_campaign', JSON.stringify(campaign)); }catch(e){}
  LB.campaign = campaign;
})(window.LB);
