/* Two-step lead form: validation, step navigation, submission.
   Fires `lb:lead-submitted` on document after a successful send. */
(function(LB){
  'use strict';
  var $ = LB.$, $$ = LB.$$, cfg = LB.cfg;
  var form = $('#lead-form'), s1 = $('[data-step="1"]', form), s2 = $('[data-step="2"]', form);
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  // Validation
  function check(input){
    var v = input.value.trim(), ok = true;
    if (input.required && !v) ok = false;
    if (ok && input.type === 'email' && v && !emailRe.test(v)) ok = false;
    input.closest('.field').classList.toggle('bad', !ok);
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  }
  function checkAll(scope){
    var bad = $$('input[required]', scope).filter(function(i){ return !check(i); });
    if (bad.length){ bad[0].focus(); return false; }
    return true;
  }
  $$('input', form).forEach(function(i){
    i.addEventListener('blur', function(){ if(i.value || i.getAttribute('aria-invalid')==='true') check(i); });
    i.addEventListener('input', function(){ if(i.getAttribute('aria-invalid')==='true') check(i); });
  });

  var started = false;
  form.addEventListener('focusin', function(){ if(!started){ started = true; LB.track('form_start'); } });

  // Steps
  function step(n){
    s1.hidden = n !== 1; s2.hidden = n !== 2;
    $('#p2').classList.toggle('on', n === 2);
    $('#step-lbl').textContent = 'Step ' + n + ' of 2';
    $('legend', n === 1 ? s1 : s2).focus();
  }
  $('[data-next]', form).addEventListener('click', function(){ if(checkAll(s1)){ LB.track('form_step2'); step(2); } });
  $('[data-back]', form).addEventListener('click', function(){ step(1); });
  $$('input', s1).forEach(function(i){ i.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); $('[data-next]', form).click(); } }); });

  // Submit
  var sending = false;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    if (sending) return;
    if (!s1.hidden){ $('[data-next]', form).click(); return; }
    if (!checkAll(s1)){ step(1); return; }
    if (!checkAll(s2)) return;
    var fd = new FormData(form);
    if (fd.get('company_url_hp')) return; // bot
    var lead = {};
    fd.forEach(function(v,k){ if(k !== 'company_url_hp') lead[k] = String(v).trim(); });
    lead.page = location.href.split('#')[0];
    lead.submitted_at = new Date().toISOString();
    Object.assign(lead, LB.campaign);

    var btn = $('#submit-btn'); sending = true; btn.disabled = true; btn.textContent = 'Sending…';
    $('#send-err').style.display = 'none';

    var send = cfg.endpoint
      ? fetch(cfg.endpoint, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(lead)})
          .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); })
      : Promise.resolve(console.warn('[LocalBoosting] LB_CONFIG.endpoint is empty: this lead was NOT sent.', lead));

    send.then(function(){
      LB.track('lead_submit', {challenge: lead.challenge || '', utm_campaign: lead.utm_campaign || ''});
      form.hidden = true; var d = $('#done'); d.hidden = false; d.focus();
      document.dispatchEvent(new CustomEvent('lb:lead-submitted'));
    }).catch(function(){
      $('#send-err').style.display = 'block';
    }).then(function(){ sending = false; btn.disabled = false; btn.textContent = 'Get My Free Website Mockup'; });
  });
})(window.LB);
