//header sticky
document.addEventListener('DOMContentLoaded', () => {
  var target = document.querySelector('#header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
      target.classList.add('sticky');
    } else {
      target.classList.remove('sticky');
    }
  });
});

//menubar
var menu = document.getElementById('icon');
var nav = document.getElementById('menu');

menu.onclick = () => {
  menu.classList.toggle('bx-x');
  nav.classList.toggle('open');
};

(function () {
  emailjs.init('jqy8lMA_-IrHi1v9u');
})();

document
  .getElementById('contact-form')
  .addEventListener('submit', function (event) {
    event.preventDefault();

    emailjs.sendForm('service_87r1i8m', 'template_xx6a79l', this).then(
      () => {
        alert('Message sent successfully!');
        this.reset();
      },
      (error) => {
        alert('Failed to send message. Please try again.');
        console.log(error);
      }
    );
  });
