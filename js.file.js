let contactform = document.querySelector('#contact-form');
contactform.addEventListener('submit', (e) => {})
fuction checkForm(event) {
    function checkForm(event) {
        let fullName = contactForm.fullName.value;
        if (fullName.length > 5 || fullName.length < 50) {
            console.log("Name length out of range");
            event.preventDefault();
        }
    function checkForm(event) {
        let email = contactForm.email.value;
        if (email.length > 5 || fullName.includes(@)) {
            console.log("invalid email");
            event.preventDefault();
        }
    function checkForm(event) {
        let phone = contactForm.phone.value;
        if (phone.length > 9 || fullName.length < 11) {
            console.log("Phone number out of range");
            event.preventDefault();
        }
    function checkForm(event) {
        let birthDate = contactForm.birthDate.value;
        if (birthDate.length > 5 || fullName.length < 7) {
            console.log("birthday length out of range");
            event.preventDefault();
        }
    }

