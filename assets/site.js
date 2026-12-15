const icons = {
  logo: '<path d="M3 11 12 4l9 7v9H3z"/><path d="M9 20v-4a3 3 0 0 1 3-3h3v2a5 5 0 0 1-5 5"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  outbound: '<path d="M6 18 18 6M7 6h11v11"/>',
  back: '<path d="M20 12H5m6-6-6 6 6 6"/>',
  down: '<path d="M12 4v15m-6-6 6 6 6-6"/>',
  house: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/>',
  grass: '<path d="M3 20h18M8 20c0-5-2-8-5-10 5 0 8 2 9 10m0 0c0-7 2-12 6-15-2 5-2 10-2 15m0 0c1-4 2-6 5-8"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-12 6 2 2 4-4"/>',
  camera: '<path d="M8 6l2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="3"/>',
  pin: '<path d="M19 10c0 5-7 11-7 11s-7-6-7-11a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  key: '<circle cx="8" cy="9" r="5"/><path d="m12 13 8 8m-3-3 2-2m-5-1 2-2"/>',
  sparkle: '<path d="M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10C8 12 12 8 12 2z"/>',
  leaf: '<path d="M20 4c0 10-4 15-10 15a6 6 0 0 1-6-6C4 7 10 4 20 4ZM4 20 15 9"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>'
};

function renderIcons(container = document) {
  for (const element of container.querySelectorAll('[data-icon]')) {
    const path = icons[element.dataset.icon];
    if (!path) continue;
    element.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  }
}

renderIcons();

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');

if (menu && navigation) {
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }

  menu.addEventListener('click', () => {
    const isOpen = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
  });

  navigation.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
}

if (document.querySelector('[data-quote], [data-quick-quote]')) {
  const dialog = document.createElement('dialog');
  dialog.className = 'quote-dialog';
  dialog.setAttribute('aria-labelledby', 'quote-title');
  dialog.innerHTML = `
    <div class="quote-inner">
      <button class="icon-button quote-close" type="button" aria-label="Close request"><span data-icon="close"></span></button>
      <h2 id="quote-title">Request property care</h2>
      <form class="quote-form">
        <p>Tell us what your property needs. You can copy the request when it's ready.</p>
        <div class="quote-field">
          <label for="quote-service">Service</label>
          <select id="quote-service" name="service" required autofocus>
            <option value="">Choose a service</option>
            <option data-hint="Share the plot size (cents or square feet), type of overgrowth, access and whether you want the cuttings taken away.">Grass cutting &amp; plot clearing</option>
            <option data-hint="Share the room and bathroom count, whether the home is furnished, and when it was last cleaned.">House cleaning</option>
            <option data-hint="Tell us how often you want a visit, which tasks you need each time and whether you’d like photo updates.">Regular property care</option>
            <option data-hint="Share your arrival date, the rooms to prepare and who can arrange access while you’re away.">Pre-arrival cleaning</option>
            <option data-hint="Share the number of kitchens and bathrooms, the surfaces to clean and any areas with heavy grease or scale.">Kitchen &amp; bathroom deep cleaning</option>
            <option data-hint="Describe the porch, courtyard or paths and whether they need sweeping, leaf clearing or washing.">Porch &amp; outdoor cleaning</option>
            <option data-hint="List the services you need, the areas or room count, and your preferred timing.">Multiple services</option>
          </select>
        </div>
        <label>Property location
          <input name="location" placeholder="Town or village, district" maxlength="140" required>
        </label>
        <div class="quote-field">
          <label for="quote-details">What needs doing? <span class="optional">(optional)</span></label>
          <small id="quote-detail-help" class="quote-detail-help"></small>
          <textarea id="quote-details" name="details" rows="3" maxlength="1000" aria-describedby="quote-detail-help"></textarea>
        </div>
        <button class="button button-primary" type="submit">Prepare request <span data-icon="arrow"></span></button>
        <small>This form prepares a draft on this device for you to share.</small>
      </form>
      <div class="quote-result" hidden>
        <p>Copy this draft to share with the team. You can edit it before sending.</p>
        <label>Request draft <textarea rows="6" readonly></textarea></label>
        <div class="quote-actions">
          <button class="button button-primary" type="button" data-copy>Copy request</button>
          <button class="button button-outline" type="button" data-edit>Edit details</button>
        </div>
        <small class="copy-status" role="status"></small>
      </div>
    </div>`;
  document.body.append(dialog);
  renderIcons(dialog);

  const quoteForm = dialog.querySelector('.quote-form');
  const serviceSelect = quoteForm.elements.service;
  const detailHelp = dialog.querySelector('#quote-detail-help');
  const result = dialog.querySelector('.quote-result');
  const draft = result.querySelector('textarea');
  const copyStatus = result.querySelector('.copy-status');

  function updateDetailHelp() {
    detailHelp.textContent = serviceSelect.selectedOptions[0]?.dataset.hint
      ?? 'Include the areas to clean, preferred timing and who can arrange access.';
  }

  function openQuote(service = '', location = '') {
    quoteForm.reset();
    serviceSelect.value = service;
    updateDetailHelp();
    quoteForm.elements.location.value = location;
    quoteForm.elements.location.setCustomValidity('');
    quoteForm.hidden = false;
    result.hidden = true;
    copyStatus.textContent = '';
    dialog.showModal();
  }

  for (const button of document.querySelectorAll('[data-quote]')) {
    button.addEventListener('click', () => openQuote(button.dataset.quote));
  }

  document.querySelector('[data-quick-quote]')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    openQuote(data.get('service'), data.get('location').trim());
  });

  dialog.querySelector('.quote-close').addEventListener('click', () => dialog.close());

  serviceSelect.addEventListener('change', updateDetailHelp);
  quoteForm.elements.location.addEventListener('input', (event) => event.target.setCustomValidity(''));
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(quoteForm);
    const location = data.get('location').trim();
    if (!location) {
      quoteForm.elements.location.setCustomValidity('Enter the town or village where the property is located.');
      quoteForm.elements.location.reportValidity();
      return;
    }

    const details = data.get('details').trim();
    const lines = [
      'Hello, I’d like a quote for property care.',
      '',
      `Service: ${data.get('service')}`,
      `Property location: ${location}`
    ];
    if (details) lines.push(`Details: ${details}`);
    draft.value = lines.join('\n');
    quoteForm.hidden = true;
    result.hidden = false;
    draft.focus();
  });

  result.querySelector('[data-edit]').addEventListener('click', () => {
    result.hidden = true;
    quoteForm.hidden = false;
    copyStatus.textContent = '';
    serviceSelect.focus();
  });

  result.querySelector('[data-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(draft.value);
      copyStatus.textContent = 'Request copied.';
    } catch {
      draft.focus();
      draft.select();
      copyStatus.textContent = 'Request selected. Use your device’s copy command.';
    }
  });
}
