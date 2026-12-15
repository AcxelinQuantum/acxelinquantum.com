// Product access gate: the walkthrough video is only added to the page after the visitor submits the form.
// Leads go to FORM_ENDPOINT (JSON POST) once one is configured; until then they use the same
// mailto handoff as the contact page. Note: this is a client-side gate, not access control.
(function () {
  const FORM_ENDPOINT = '';
  const INBOX = 'info@acxelinquantum.com';
  const FREE_MAIL = /@(gmail|googlemail|yahoo|ymail|hotmail|outlook|live|msn|aol|icloud|me|proton|protonmail|gmx|mail|yandex|zoho)\.[a-z.]+$/i;

  const section = document.querySelector('.product-access');
  if (!section) return;
  const id = section.dataset.product;
  const name = section.dataset.name;
  const key = 'aqAccess:' + id;
  const form = section.querySelector('.gate-form');
  const stage = section.querySelector('.gate-stage');

  function unlock(autoplay) {
    const video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = '../assets/products/' + id + '.jpg';
    video.width = 1280;
    video.height = 720;
    video.innerHTML = '<source src="../assets/products/' + id + '.mp4" type="video/mp4">' +
      '<track kind="captions" srclang="en" label="English" src="../assets/products/' + id + '.vtt">';
    const figure = document.createElement('figure');
    figure.appendChild(video);
    figure.insertAdjacentHTML('beforeend', '<figcaption><strong>' + name + ', in three minutes.</strong><span>Recorded from the product itself. Captions are in the player.</span></figcaption>');
    stage.replaceChildren(figure);
    figure.insertAdjacentHTML('beforebegin', '<p class="eyebrow gold">WELCOME INSIDE</p>');
    form.outerHTML = '<p class="gate-thanks">Thanks, you’re in. Want to see it running in your own environment? <a href="../contact.html?subject=' +
      encodeURIComponent(name + ' demo') + '&description=' + encodeURIComponent('I would like a ' + name + ' demo for my organization.') +
      '">Book a demo <span>↗</span></a></p>';
    section.classList.add('unlocked');
    if (autoplay) video.play().catch(() => {});
  }

  try { if (localStorage.getItem(key)) { unlock(false); return; } } catch (e) {}

  const website = form.elements.website;
  const email = form.elements.email;
  email.addEventListener('input', () => email.setCustomValidity(''));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const site = website.value.trim();
    if (site && !/^https?:\/\//i.test(site)) website.value = 'https://' + site;
    email.setCustomValidity(FREE_MAIL.test(email.value.trim()) ? 'Please use your company email address.' : '');
    if (!form.reportValidity()) return;

    const lead = {
      product: name,
      name: form.elements.name.value.trim(),
      email: email.value.trim(),
      phone: form.elements.phone.value.trim(),
      website: website.value.trim(),
      page: location.href,
    };

    if (FORM_ENDPOINT) {
      fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(lead), keepalive: true }).catch(() => {});
    } else {
      const body = ['Product access request: ' + name, '', 'Name: ' + lead.name, 'Company email: ' + lead.email,
        'Mobile phone: ' + lead.phone, 'Company website: ' + lead.website, 'Page: ' + lead.page].join('\n');
      location.href = 'mailto:' + INBOX + '?subject=' + encodeURIComponent(name + ' access request') + '&body=' + encodeURIComponent(body);
    }

    try { localStorage.setItem(key, '1'); } catch (e) {}
    unlock(true);
  });
})();
