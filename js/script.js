const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

function handleForm(formId, messageId, successText) {
  const form = document.getElementById(formId);
  const message = document.getElementById(messageId);
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    message.textContent = successText;
    form.reset();
  });
}

handleForm('quickForm', 'quickMessage', 'Thanks! Your consultation request has been received.');
handleForm('quoteForm', 'quoteMessage', 'Thanks! We will contact you shortly about your project.');

document.getElementById('year').textContent = new Date().getFullYear();
