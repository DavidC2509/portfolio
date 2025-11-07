// Language switcher functionality
document.addEventListener('DOMContentLoaded', () => {
	const currentLang = localStorage.getItem('language') || 'en';
	document.documentElement.lang = currentLang;
	
	// Update all elements with data-en and data-es attributes
	function updateLanguage(lang) {
		const elements = document.querySelectorAll('[data-en][data-es]');
		elements.forEach(element => {
			const text = element.getAttribute(`data-${lang}`);
			if (text) {
				element.textContent = text;
			}
		});
	}
	
	// Initialize with current language
	updateLanguage(currentLang);
	
	// Listen for language changes
	window.addEventListener('languageChanged', (event) => {
		updateLanguage(event.detail.language);
	});
});
