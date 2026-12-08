// Envoi asynchrone du formulaire via Formspree (compatible GitHub Pages)
document.addEventListener('DOMContentLoaded', () => {
	const form = document.getElementById('contact-form-github');
	const submitBtn = document.getElementById('submit-btn');
	const successBox = document.getElementById('form-success');
	const errorBox = document.getElementById('form-error');

	if (!form) return;

	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		successBox.style.display = 'none';
		errorBox.style.display = 'none';
		submitBtn.disabled = true;
		submitBtn.textContent = 'Envoi en cours...';

		try {
			const response = await fetch(form.action, {
				method: form.method,
				body: new FormData(form),
				headers: {'Accept': 'application/json'}
			});

			if (response.ok) {
				successBox.style.display = 'block';
				form.reset();
			} else {
				errorBox.style.display = 'block';
			}
		} catch (err) {
			errorBox.style.display = 'block';
		} finally {
			submitBtn.disabled = false;
			submitBtn.textContent = 'Envoyer le message ✉️';
		}
	});
});
