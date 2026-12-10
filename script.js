document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileMenu();
    initBookingForm();
    initScrollFeatures();
    initFooterYear();
});

// 1. GERENCIAMENTO DE TEMA (salva preferência no navegador)
function initTheme() {
    const themeToggle = document.querySelector("#themeToggle");
    const themeIcon = document.querySelector("#themeIcon");
    const themeLabel = document.querySelector("#themeLabel");

    if (!themeToggle || !themeIcon || !themeLabel) return;

    const savedTheme = localStorage.getItem("inkhouse-theme");
    if (savedTheme === "light") {
        document.body.classList.add("light");
    }

    function updateThemeButton() {
        const isLight = document.body.classList.contains("light");
        themeIcon.textContent = isLight ? "☾" : "☀";
        themeLabel.textContent = isLight ? "Modo escuro" : "Modo claro";
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light");
        const currentTheme = document.body.classList.contains("light") ? "light" : "dark";
        localStorage.setItem("inkhouse-theme", currentTheme);
        updateThemeButton();
    });

    updateThemeButton();
}

// 2. MENU MOBILE
function initMobileMenu() {
    const menuToggle = document.querySelector("#menuToggle");
    const navMenu = document.querySelector("#navMenu");

    if (!menuToggle || !navMenu) return;

    function setMenuState(isOpen) {
        navMenu.classList.toggle("open", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.textContent = isOpen ? "×" : "☰";
    }

    menuToggle.addEventListener("click", () => {
        const isOpen = !navMenu.classList.contains("open");
        setMenuState(isOpen);
    });

    navMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            setMenuState(false);
        });
    });
}

// 3. FORMULÁRIO DE AGENDAMENTO (pronto para evoluir para API ou WhatsApp)
function initBookingForm() {
    const bookingForm = document.querySelector("#bookingForm");
    const formMessage = document.querySelector("#formMessage");
    const dateInput = document.querySelector("#data");

    if (!bookingForm || !formMessage) return;

    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
    }

    bookingForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        const formData = new FormData(bookingForm);
        const dados = Object.fromEntries(formData.entries());

        const nomeLimpo = (dados.nome || "").trim();
        const servico = dados.servico || "serviço";
        const artistaTexto = dados.artista && dados.artista !== "Sem preferência"
            ? ` com ${dados.artista}`
            : "";

        formMessage.textContent =
            `Obrigado, ${nomeLimpo}! Sua solicitação de ${servico}${artistaTexto} foi preenchida. Este protótipo não envia os dados; entre em contato com o estúdio para confirmar.`;

        bookingForm.reset();
    });
}

// 4. ROLAGEM E BOTÃO VOLTAR AO TOPO
function initScrollFeatures() {
    const backTop = document.querySelector("#backTop");
    if (!backTop) return;

    window.addEventListener("scroll", () => {
        backTop.classList.toggle("show", window.scrollY > 450);
    }, { passive: true });

    backTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// 5. ANO AUTOMÁTICO NO RODAPÉ
function initFooterYear() {
    const yearEl = document.querySelector("#year");
    if (yearEl) {
        yearEl.textContent = String(new Date().getFullYear());
    }
}
