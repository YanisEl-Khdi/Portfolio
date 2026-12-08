// Ouverture / fermeture de la fenêtre flottante du CV

document.addEventListener('DOMContentLoaded', () => {
	const openBtn = document.getElementById('open-cv-modal');
	const closeBtn = document.getElementById('close-cv-modal');
	const overlay = document.getElementById('cv-modal-overlay');

	if (!openBtn || !closeBtn || !overlay) return;

	const openModal = () => {
		overlay.classList.add('open');
		document.body.style.overflow = 'hidden';
	};

	const closeModal = () => {
		overlay.classList.remove('open');
		document.body.style.overflow = '';
	};

	openBtn.addEventListener('click', openModal);
	closeBtn.addEventListener('click', closeModal);
	overlay.addEventListener('click', (e) => {
		if (e.target === overlay) closeModal();
	});
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && overlay.classList.contains('open')) closeModal();
	});
});
