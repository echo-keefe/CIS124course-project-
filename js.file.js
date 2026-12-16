let contactform = document.querySelector('#contact-form');
contactform.addEventListener('submit', (e) => {})
fuction checkForm(event) {
    let fullname = contactform.fullName.value
    if (fullname.length < 5 || fullname.length > 50) {}
}