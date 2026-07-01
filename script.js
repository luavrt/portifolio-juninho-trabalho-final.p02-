// ano atual no rodape
document.getElementById("ano-atual").textContent = new Date().getFullYear();

//menu mobile
const navToggle = document.getElementById("nav-toggle");
const mainNav = document.getElementById("main-nav");

navToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// fecha o menu automaticamente ao clicar em um link (no celular)
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// trocar de tema escuro/claro
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  themeIcon.textContent = isLight ? "☀️" : "🌙";
});

//validação do formulario
const form = document.getElementById("form-contato");
const feedback = document.getElementById("form-feedback");

form.addEventListener("submit", (event) => {
  // Impede o envio, já que não tem back-end nesse projeto
  event.preventDefault();

  const campos = form.querySelectorAll("input[required], textarea[required]");
  let formValido = true;

  campos.forEach((campo) => {
    if (campo.value.trim() === "") {
      campo.classList.add("invalid");
      formValido = false;
    } else {
      campo.classList.remove("invalid");
    }
  });

  // Validação do formato de e-mail
  const emailCampo = document.getElementById("email");
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailCampo.value.trim() !== "" && !emailRegex.test(emailCampo.value.trim())) {
    emailCampo.classList.add("invalid");
    formValido = false;
  }

  if (!formValido) {
    feedback.textContent = "Preencha todos os campos corretamente antes de enviar.";
    feedback.className = "form-feedback error";
    return;
  }

  // confirmação de envio
  feedback.textContent = "Mensagem enviada com sucesso! Em breve entraremos em contato.";
  feedback.className = "form-feedback success";
  form.reset();
});
