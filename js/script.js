document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

document.querySelector('.form').addEventListener('submit', e => {
  e.preventDefault();
  alert('Спасибо! Сообщение отправлено.');
  e.target.reset();
});
