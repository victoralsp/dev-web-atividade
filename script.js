const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.classList.toggle('open', isOpen);
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', false);
        });
    });
}

const btnSobre = document.getElementById('btn-sobre');
const conteudoSobre = document.getElementById('conteudo-sobre');

if (btnSobre) {
    btnSobre.addEventListener('click', () => {
        const aberto = conteudoSobre.classList.toggle('aberto');
        btnSobre.textContent = aberto ? 'Ver menos' : 'Ver mais';
        btnSobre.setAttribute('aria-expanded', aberto);
    });
}

const btnDarkMode = document.getElementById('dark-mode-toggle');

btnDarkMode.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

const form = document.getElementById('form-contato');
const msgStatus = document.getElementById('msg-status');

if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome').value;
        const email = document.getElementById('email').value;
        const mensagem = document.getElementById('mensagem').value;

        if (nome === "" || email === "" || mensagem === "") {
            msgStatus.textContent = "Por favor, preencha todos os campos obrigatórios!";
            msgStatus.style.color = "red";
        } else {
            msgStatus.textContent = "Mensagem enviada com sucesso!";
            msgStatus.style.color = "green";
            form.reset();
        }
    });
}


