// NBEA site behaviour: mobile menu, copy buttons, gallery lightbox, forms.
(() => {
  // Mobile menu
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') !== 'true';
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { toggle.click(); toggle.focus(); }
    });
  }

  // Copy-to-clipboard buttons
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const label = btn.querySelector('span');
      const before = label.textContent;
      try { await navigator.clipboard.writeText(btn.dataset.copy); label.textContent = 'Copied'; btn.classList.add('done'); }
      catch { label.textContent = 'Select & copy'; }
      setTimeout(() => { label.textContent = before; btn.classList.remove('done'); }, 2000);
    });
  });

  // Gallery lightbox
  const box = document.querySelector('dialog.lightbox');
  if (box) {
    const img = box.querySelector('img');
    const cap = box.querySelector('p');
    document.querySelectorAll('[data-full]').forEach((b) => b.addEventListener('click', () => {
      img.src = b.dataset.full; img.alt = b.dataset.caption || ''; cap.textContent = b.dataset.caption || '';
      box.showModal();
    }));
    box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('.close')) box.close(); });
  }

  // Membership form: add / remove dependents (max 4)
  const depWrap = document.getElementById('dependents');
  const depTpl = document.getElementById('dependent-template');
  const addDep = document.getElementById('add-dependent');
  if (depWrap && depTpl && addDep) {
    const renumber = () => {
      const items = depWrap.querySelectorAll('.dependent');
      items.forEach((el, i) => {
        el.querySelector('h3').textContent = `Dependent ${i + 1}`;
        el.querySelectorAll('[data-name]').forEach((f) => {
          f.name = `Dependent ${i + 1} - ${f.dataset.name}`;
          f.id = `dep${i + 1}-${f.dataset.key}`;
          const l = el.querySelector(`label[data-for="${f.dataset.key}"]`);
          if (l) l.htmlFor = f.id;
        });
      });
      addDep.hidden = items.length >= 4;
    };
    addDep.addEventListener('click', () => {
      depWrap.appendChild(depTpl.content.cloneNode(true));
      renumber();
      depWrap.lastElementChild.querySelector('input').focus();
    });
    depWrap.addEventListener('click', (e) => {
      if (e.target.closest('.remove-dependent')) { e.target.closest('.dependent').remove(); renumber(); addDep.focus(); }
    });
  }

  document.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));

  // Forms: validate, then POST to the configured endpoint, or fall back to an email draft.
  document.querySelectorAll('form[data-nbea-form]').forEach((form) => {
    const status = form.querySelector('.form-status');
    const show = (cls, msg) => { status.hidden = false; status.className = `form-status ${cls}`; status.textContent = msg; status.focus(); };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      form.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
      const invalid = [...form.elements].filter((f) => f.willValidate && !f.checkValidity());
      if (invalid.length) {
        invalid.forEach((f) => f.setAttribute('aria-invalid', 'true'));
        show('err', `Please check ${invalid.length === 1 ? 'the highlighted field' : `the ${invalid.length} highlighted fields`}.`);
        invalid[0].focus();
        return;
      }
      if (form.website && form.website.value) return; // spam honeypot

      const data = new FormData(form);
      data.delete('website');
      const endpoint = form.dataset.endpoint;
      const subject = form.dataset.subject || 'Message from nbea.in';

      if (endpoint) {
        const btn = form.querySelector('[type=submit]');
        btn.disabled = true;
        try {
          data.append('_subject', subject);
          const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
          if (!res.ok) throw new Error(String(res.status));
          form.reset();
          show('ok', form.dataset.success || 'Thank you. Your message has been sent.');
        } catch {
          show('err', `Sorry, that did not go through. Please email us at ${form.dataset.email} or call ${form.dataset.phone}.`);
        } finally { btn.disabled = false; }
        return;
      }

      // No endpoint configured: open the visitor's email app with everything filled in.
      const lines = [];
      for (const [k, v] of data.entries()) if (typeof v === 'string' && v.trim()) lines.push(`${k}: ${v.trim()}`);
      const body = lines.join('\n');
      window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      show('ok', form.dataset.mailtoNote || 'Your email app should now open with your message ready. Please press Send there.');
    });
  });
})();
