/* Modal: the single lead form moves into the popup, and back on close. */
(function(LB){
  'use strict';
  var $ = LB.$, $$ = LB.$$;
  var card = $('#lead-card'), slot = $('#form-slot'), modal = $('#modal'), box = $('#modal-box'), lastFocus = null;

  function openModal(src){
    LB.track('cta_click', {cta_location: src});
    lastFocus = document.activeElement;
    box.appendChild(card);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function(){ var f = $('fieldset:not([hidden]) input', card) || $('#done', card); f && f.focus(); }, 60);
  }
  function closeModal(){
    if(!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    slot.appendChild(card);
    document.body.style.overflow = '';
    lastFocus && lastFocus.focus && lastFocus.focus();
  }

  $$('[data-cta]').forEach(function(b){ b.addEventListener('click', function(){ openModal(b.getAttribute('data-cta')); }); });
  $('#modal-x').addEventListener('click', closeModal);
  modal.addEventListener('click', function(e){ if(e.target === modal) closeModal(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeModal(); });
})(window.LB);
