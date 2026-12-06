window.initFormValidation = function() {
    const forms = document.querySelectorAll('.form--validate');

    forms.forEach(form => {
        const submitBtn = form.querySelector('button[type="submit"]');
        if (!submitBtn) return;

        const checkValidity = () => {
            if (form.checkValidity()) {
                submitBtn.removeAttribute('disabled');
            } else {
                submitBtn.setAttribute('disabled', 'disabled');
            }
        };

        form.addEventListener('input', checkValidity);
        form.addEventListener('change', checkValidity);
        form.addEventListener('click', checkValidity);

        checkValidity();
    });
};