(() => {
  const form = document.getElementById('rsvpForm');
  if (!form) return;
  const NUMBER = '+917014059560';               // WhatsApp number that receives RSVPs
  const nameEl = document.getElementById('rName');
  const guestsWrap = document.getElementById('rGuestsWrap');

  form.addEventListener('change', () => {
    guestsWrap.hidden = form.going.value === 'no';
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = nameEl.value.trim();
    if (!name) { nameEl.focus(); return; }
    const msg = form.msg.value.trim();
    let text;
    if (form.going.value === 'yes') {
      const n = form.guests.value;
      text = `Hi! This is ${name}. We will attend the wedding of Kanika and Pranay on 31 January 2027. ` +
             `Total guests: ${n}.`;
    } else {
      text = `Hi! This is ${name}. Sorry, we won't be able to attend the wedding of Kanika and Pranay, ` +
             `but we wish you both a lifetime of happiness.`;
    }
    if (msg) text += ` Message: ${msg}`;
    const url = `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`;
    if (!window.open(url, '_blank', 'noopener')) location.href = url;
  });
})();