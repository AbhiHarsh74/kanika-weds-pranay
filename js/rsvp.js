(() => {
  const form = document.getElementById('rsvpForm');
  if (!form) return;
  const NUMBER = '917014059560';               // WhatsApp number that receives RSVPs (country code, no +)
  const nameEl = document.getElementById('rName');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = nameEl.value.trim();
    if (!name) { nameEl.focus(); return; }

    const text = `Hi! This is ${name}. We will attend the wedding of Kanika and Pranay on 31 January 2027.`;
    const url = `https://wa.me/${NUMBER}?text=${encodeURIComponent(text)}`;

    // Open in a new tab; if the browser blocks it, use the current tab.
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else location.href = url;
  });
})();