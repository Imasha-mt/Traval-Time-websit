function scrollToSection(sectionId) {
    document.querySelector(sectionId).scrollIntoView({ behavior: 'smooth' });
}
// Handle form submission
document.querySelector('.contact-form').addEventListener('submit', (event) => {
    event.preventDefault(); 
    alert('Thank you for reaching out! We will get back to you soon.');
    document.querySelector('.contact-form').reset();
});
