document.addEventListener('DOMContentLoaded', function () {
    const toastElement = document.getElementById('feedbackToast');
    const toastBody = document.getElementById('feedbackToastBody');
    const feedbackToast = toastElement ? new bootstrap.Toast(toastElement, { delay: 3500 }) : null;

    function showFeedback(message) {
        if (!feedbackToast || !toastBody) return;
        toastBody.textContent = message;
        feedbackToast.show();
    }

    // Contact modal submission feedback
    const contactForm = document.getElementById('contactModalForm');
    const contactModalEl = document.getElementById('contactModal');
    if (contactForm && contactModalEl) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const modalInstance = bootstrap.Modal.getInstance(contactModalEl) || new bootstrap.Modal(contactModalEl);
            this.reset();
            modalInstance.hide();
            showFeedback('Message sent! Our team will get back to you soon.');
        });

        // Pre-fill message when opened from a feature card "See more" button
        contactModalEl.addEventListener('show.bs.modal', function (event) {
            const trigger = event.relatedTarget;
            const featureName = trigger ? trigger.getAttribute('data-feature') : null;
            const messageInput = document.getElementById('contactMessage');
            if (featureName && messageInput) {
                messageInput.value = `I'd like to learn more about ${featureName}.`;
            }
        });
    }

    // Navbar search with keyword mapping and feedback
    const searchForm = document.getElementById('navSearchForm');
    const searchInput = document.getElementById('navSearchInput');
    if (searchForm && searchInput) {
        const keywordMap = [
            { target: '#hero', keywords: ['hero', 'home', 'start', 'nova', 'dream'] },
            { target: '#about', keywords: ['about', 'fast', 'anywhere', 'secure', 'collaborative', 'analytics', 'productive'] },
            { target: '#features', keywords: ['features', 'place', 'team', 'collaboration', 'progress', 'track'] },
            { target: '#faq', keywords: ['faq', 'question', 'questions', 'help', 'support'] },
            { target: '#contact', keywords: ['contact', 'email', 'message', 'register'] }
        ];

        searchForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const query = searchInput.value.trim().toLowerCase();
            if (!query) {
                showFeedback('Enter a keyword such as "features", "about", or "faq".');
                return;
            }
            const match = keywordMap.find(entry =>
                entry.keywords.some(kw => kw.includes(query) || query.includes(kw))
            );
            if (match) {
                document.querySelector(match.target).scrollIntoView({ behavior: 'smooth' });
                searchInput.blur();
            } else {
                showFeedback(`No section found for "${searchInput.value.trim()}".`);
            }
        });
    }

    // Auto-close mobile navbar collapse when clicking a nav link
    const navbarCollapse = document.getElementById('navbarSupportedContent');
    if (navbarCollapse) {
        navbarCollapse.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                if (navbarCollapse.classList.contains('show')) {
                    const collapseInstance = bootstrap.Collapse.getInstance(navbarCollapse)
                        || new bootstrap.Collapse(navbarCollapse, { toggle: false });
                    collapseInstance.hide();
                }
            });
        });
    }
});
