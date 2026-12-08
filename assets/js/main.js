// Gestion du thème clair/sombre, navigation mobile, filtres et formulaire
document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('portfolio-theme', next);
      themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
    });
  }

  // Menu mobile
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Filtre des réalisations sur realisations.html
  const filterBtns = document.querySelectorAll('[data-filter]');
  const projectCards = document.querySelectorAll('[data-category]');
  if (filterBtns.length && projectCards.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('btn-primary'));
        filterBtns.forEach(b => b.classList.add('btn-outline'));
        btn.classList.remove('btn-outline');
        btn.classList.add('btn-primary');

        const filter = btn.getAttribute('data-filter');
        projectCards.forEach(card => {
          const cats = card.getAttribute('data-category').split(' ');
          if (filter === 'all' || cats.includes(filter)) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }



  // Formulaire de contact
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const alertBox = document.getElementById('form-success');
      if (alertBox) {
        alertBox.style.display = 'block';
        contactForm.reset();
      }
    });
  }
});


async function loadLayout() {
	const isSubfolder = window.location.pathname.includes('/projets/');
	const root = isSubfolder ? '../' : '';

	const loadComponent = async (selector, file) => {
		const target = document.querySelector(selector);
		if (!target) return;
		
		const response = await fetch(`${root}assets/components/${file}`);
		if (!response.ok) return;
		
		const html = await response.text();
		target.innerHTML = html.replaceAll('{{ROOT}}', root);
	};

	await Promise.all([
		loadComponent('#header-container', 'header.html'),
		loadComponent('#footer-placeholder', 'footer.html')
	]);

	// Activer le bon lien dans la navigation
	const currentPage = window.location.pathname.split('/').pop() || 'index.html';
	document.querySelectorAll('.nav-links a').forEach((link) => {
		const linkPage = link.getAttribute('data-page');
		if (linkPage === currentPage || (isSubfolder && linkPage === 'realisations.html')) {
			link.classList.add('active');
		}
	});
}

document.addEventListener('DOMContentLoaded', loadLayout);
