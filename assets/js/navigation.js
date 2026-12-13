(function () {
  const menu = document.querySelector('.sections-toggle');
  const links = [...document.querySelectorAll('#section-links a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const setExpanded = open => menu.setAttribute('aria-expanded', String(open));

  menu.addEventListener('click', () => setExpanded(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) setExpanded(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setExpanded(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.sections')) setExpanded(false);
  });

  let current;
  function updateActiveLink() {
    let index = 0;
    sections.forEach((section, i) => {
      if (section && section.getBoundingClientRect().top <= 115) index = i;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
      const target = links.findIndex(link => link.hash === location.hash);
      index = target > index ? target : links.length - 1;
    }
    if (links[index] === current) return;
    if (current) current.removeAttribute('aria-current');
    current = links[index];
    current.setAttribute('aria-current', 'location');
  }
  ['scroll', 'resize', 'hashchange'].forEach(event => window.addEventListener(event, updateActiveLink));
  updateActiveLink();
})();
