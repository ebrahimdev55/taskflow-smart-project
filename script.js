// 1. Pricing Toggle Logic
const pricingCheckbox = document.getElementById('pricing-checkbox');
const amounts = document.querySelectorAll('.amount');

pricingCheckbox.addEventListener('change', () => {
    amounts.forEach(amount => {
        if (pricingCheckbox.checked) {
            amount.textContent = amount.getAttribute('data-yearly');
        } else {
            amount.textContent = amount.getAttribute('data-monthly');
        }
    });
});

// 2. FAQ Accordion Logic
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        
        // Toggle active class
        faqItem.classList.toggle('active');
    });
});