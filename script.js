const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('nav');

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

const sortCards = document.querySelectorAll('.sort-card');
const infoPanel = document.getElementById('infoPanel');

sortCards.forEach((card) => {
  card.addEventListener('click', () => {
    sortCards.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });

    card.classList.add('active');
    card.setAttribute('aria-pressed', 'true');

    const title = card.querySelector('.sort-name').textContent;
    const description = card.dataset.info;
    infoPanel.innerHTML = `<span class="info-icon">i</span><p><strong>${title}:</strong> ${description}</p>`;
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
