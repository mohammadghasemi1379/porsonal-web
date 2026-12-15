// Add the profile URLs here. Use a mailto: URL for email.
const socialLinks = {
  instagram: 'https://www.instagram.com/another_mohammad',
  whatsapp: 'https://wa.me/989195007548',
  email: 'mailto:mohammadgh.dev@gmail.com',
  telegram: 'https://t.me/+989195007548',
};

for (const placeholder of document.querySelectorAll('[data-channel]')) {
  const url = socialLinks[placeholder.dataset.channel];
  if (!url) continue;

  const link = document.createElement('a');
  link.className = placeholder.className;
  link.href = url;
  link.setAttribute('aria-label', placeholder.getAttribute('aria-label'));
  link.title = placeholder.title;
  link.append(...placeholder.childNodes);
  placeholder.replaceWith(link);
}

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

for (const controls of document.querySelectorAll('[data-rail-controls]')) {
  const rail = document.getElementById(controls.dataset.railControls);
  const [previous, next] = controls.querySelectorAll('button');

  function updateControls() {
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    controls.hidden = maxScroll <= 1;
    previous.disabled = rail.scrollLeft <= 1;
    next.disabled = rail.scrollLeft >= maxScroll - 1;
  }

  for (const button of [previous, next]) {
    button.addEventListener('click', () => {
      rail.scrollBy({
        left: Number(button.dataset.step) * rail.clientWidth * 0.72,
        behavior: motionPreference.matches ? 'instant' : 'smooth',
      });
    });
  }

  rail.addEventListener('scroll', updateControls, { passive: true });
  new ResizeObserver(updateControls).observe(rail);
  updateControls();
}
