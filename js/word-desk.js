import {store} from './model.js';
import {escapeText as esc} from './round-result.js';
import {recognised, suggestions} from './spelling.js';

// Private views exist only in the workshop DOM. Nothing here is written to a save.
export function wordDesk(root, screen) {
  const q = selector => root.querySelector(selector);
  let onHide;
  function leave() { onHide = null; }
  function conceal() { if(onHide) onHide(); }
  const visibility = () => { if(document.hidden) conceal(); };
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('pagehide',conceal);

  function pin(success, cancel, concealView=cancel) {
    onHide=concealView;
    screen(store.state.hasPin ? `<form class="st-form st-card"><label>Grown-up PIN<input name="pin" type="password" pattern="[0-9]{4}" maxlength="4" inputmode="numeric" autocomplete="off" required></label>
      <p role="status"></p><button class="primary">Check PIN</button></form><button class="secondary" data-cancel>Go back</button>` :
      '<p>A grown-up can set a PIN in Settings. For now, go back or choose another word.</p><button class="secondary" data-cancel>Go back</button>');
    q('[data-cancel]').onclick=cancel;
    const form=q('form');
    if(form) form.onsubmit=async e=>{
      e.preventDefault();
      const button=form.querySelector('button');
      button.disabled=true;
      try {
        const ok=await store.unlock(form.elements.pin.value);
        if(ok) store.lock(); // One private check, never an open settings session.
        if(!form.isConnected || document.hidden) return;
        form.elements.pin.value='';
        if(ok) success();
        else q('[role=status]').textContent='Try the four numbers again.';
      } catch {
        if(form.isConnected) q('[role=status]').textContent='The PIN could not be checked. Please try again.';
      } finally { button.disabled=false; }
    };
  }

  function open({initial={word:'',clues:['','']}, verify=false, done, cancel}) {
    let draft={word:initial.word,clues:[...initial.clues]};
    const close=()=>{leave();cancel();};
    function edit() {
      onHide=close;
      screen(`<form class="st-form st-card" autocomplete="off">
        <label>Secret word (2 to 16 letters)<input name="secret" type="text" value="${esc(draft.word)}" pattern="[A-Za-z]{2,16}" required maxlength="16" spellcheck="false" autocorrect="off" autocapitalize="none"></label>
        <button type="button" class="secondary" data-mask>Hide word</button>
        <label>First clue (optional)<input name="firstClue" maxlength="90" value="${esc(draft.clues[0])}"></label>
        <label>Clearer clue (optional)<input name="secondClue" maxlength="90" value="${esc(draft.clues[1])}"></label>
        <button class="primary" data-review>Review word</button></form><button class="secondary" data-cancel>${verify?'Hide and return':'Back to setter handover'}</button>`);
      const f=q('form').elements;
      q('[data-mask]').onclick=e=>{
        f.secret.type=f.secret.type==='text'?'password':'text';
        e.currentTarget.textContent=f.secret.type==='text'?'Hide word':'Show word';
      };
      q('[data-cancel]').onclick=close;
      q('form').onsubmit=e=>{
        e.preventDefault();
        draft={word:f.secret.value.toLowerCase(),clues:[f.firstClue.value.trim(),f.secondClue.value.trim()]};
        review(false);
      };
    }
    function review(approved) {
      onHide=close;
      const known=recognised(draft.word), accepted=known||approved||verify;
      const choices=known?[]:suggestions(draft.word);
      screen(`<h2>Check your word</h2><p class="secret-preview">${esc(draft.word)}</p>
        <p>${known?'Does it look right?':"This word is new to our list. Check the letters together."}</p>
        ${choices.length?`<p>Did you mean:</p><div class="button-row">${choices.map(w=>`<button class="secondary" data-choice="${w}">${w}</button>`).join('')}</div>`:''}
        ${draft.clues.filter(Boolean).map(c=>`<p>Clue: ${esc(c)}</p>`).join('')}
        <div class="button-row"><button class="secondary" data-edit>Edit spelling or clues</button>
        ${accepted?`<button class="primary" data-confirm>${verify?'Confirm and restart round':'Confirm and hide word'}</button>`:'<button class="primary" data-approve>Ask a grown-up to approve</button>'}
        ${verify?'<button class="secondary" data-cancel>Hide without changes</button>':''}</div>`);
      q('[data-edit]').onclick=edit;
      for(const b of root.querySelectorAll('[data-choice]')) b.onclick=()=>{draft.word=b.dataset.choice;review(false);};
      if(q('[data-confirm]')) q('[data-confirm]').onclick=()=>{leave();done(draft);};
      if(q('[data-approve]')) q('[data-approve]').onclick=()=>pin(()=>review(true),()=>review(false),close);
      if(q('[data-cancel]')) q('[data-cancel]').onclick=close;
    }
    if(verify) pin(()=>review(false),close);
    else edit();
  }
  return {open, dispose(){leave();document.removeEventListener('visibilitychange',visibility);window.removeEventListener('pagehide',conceal);}};
}
