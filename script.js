document.addEventListener('DOMContentLoaded', function () {
    const toastEl = document.getElementById('feedbackToast');
    const toastBody = document.getElementById('feedbackToastBody');
    const feedbackToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3500 }) : null;

    // Contact modal submission feedback
    const contactForm = document.getElementById('contactModalForm');
    const contactModalEl = document.getElementById('contactModal');
    if (contactForm && contactModalEl) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            this.reset();
            bootstrap.Modal.getOrCreateInstance(contactModalEl).hide();
            if (feedbackToast && toastBody) {
                toastBody.textContent = 'Message sent! Our team will get back to you soon.';
                feedbackToast.show();
            }
        });
    }

    // Auto-close mobile navbar collapse when clicking a nav link
    const navbarCollapse = document.getElementById('navbarSupportedContent');
    if (navbarCollapse) {
        navbarCollapse.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                if (navbarCollapse.classList.contains('show')) {
                    bootstrap.Collapse.getOrCreateInstance(navbarCollapse, { toggle: false }).hide();
                }
            });
        });
    }
});
