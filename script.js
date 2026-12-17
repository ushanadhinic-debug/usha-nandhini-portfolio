const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    navigation.classList.toggle('is-open', !expanded);
  });
}

document.querySelectorAll('[data-year]').forEach((item) => {
  item.textContent = new Date().getFullYear();
});

const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#form-status');
    if (!form.checkValidity()) {
      form.reportValidity();
      status.textContent = 'Please complete all required fields correctly.';
      return;
    }
    status.textContent = 'The required fields are valid. This demonstration form does not send messages.';
    form.reset();
  });
}
/* ===== Dark / Light Mode Toggle ===== */
const themeBtn = document.getElementById("theme-toggle");

// Munnadi save panna theme irundha adhai apply pannu
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);
}

function updateIcon() {
  const current = document.documentElement.getAttribute("data-theme");
  if (themeBtn) {
    themeBtn.textContent = current === "dark" ? "☀️" : "🌙";
  }
}
updateIcon();

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    updateIcon();
  });
}
