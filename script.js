document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initMobileMenu();
    initBookingForm();
    initScrollFeatures();
    initFooterYear();
});

// 1. GERENCIAMENTO DE TEMA (Com memória no navegador)
function initTheme() {
    const themeToggle = document.querySelector("#themeToggle");
    const themeIcon = document.querySelector("#themeIcon");
    const themeLabel = document.querySelector("#themeLabel");

    if (!themeToggle) return;

    // Verifica se o usuário já salvou uma preferência anteriormente
    const savedTheme = localStorage.getItem("inkhouse-theme");
    if (savedTheme === "light") {
        document.body.classList.add("light");
    }

    function updateButtonUI() {
        const isLight = document.body.classList.contains("light");
        themeIcon.textContent = isLight ? "☾" : "☀";
        themeLabel.textContent = isLight ? "Modo escuro" : "Modo claro";
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light");
        const currentTheme = document.body.classList.contains("light") ? "light" : "dark";
        localStorage.setItem("inkhouse-theme", currentTheme);
        updateButtonUI();
    });

    updateButtonUI();
}

// 2. MENU MOBILE
function initMobileMenu() {
    const menuToggle = document.querySelector("#menuToggle");
    const navMenu = document.querySelector("#navMenu");

    if (!menuToggle || !navMenu) return;

    const toggleMenu = (forceClose = false) => {
        const isOpen = forceClose ? false : navMenu.classList.toggle("open");
        if (forceClose) navMenu.classList.remove("open");
        
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "×" : "☰";
    };

    menuToggle.addEventListener("click", () => toggleMenu());

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => toggleMenu(true));
    });
}

// 3. FORMULÁRIO DE AGENDAMENTO (Pronto para escalar para Backend ou API WhatsApp)
function initBookingForm() {
    const bookingForm = document.querySelector("#bookingForm");
    const formMessage = document.querySelector("#formMessage");
    const dateInput = document.querySelector("#data");

    if (!bookingForm) return;

    // Impede seleção de datas anteriores a hoje
    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute("min", today);
    }

    bookingForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        // Captura todos os campos automaticamente usando FormData (ótimo para escalar)
        const formData = new FormData(bookingForm);
        const dadosAgendamento = Object.fromEntries(formData.entries());

        // Exemplo de como você poderá enviar para um servidor no futuro:
        // await fetch('/api/agendamentos', { method: 'POST', body: JSON.stringify(dadosAgendamento) });

        console.log("Dados prontos para envio:", dadosAgendamento);

        formMessage.textContent = `Obrigado, ${dadosAgendamento.nome.trim()}! Sua solicitação para ${dadosAgendamento.servico} foi registrada. Entraremos em contato pelo número ${dadosAgendamento.telefone}.`;
        
        bookingForm.reset();
    });
}

// 4. ROLAGEM E BOTÃO VOLTAR AO TOPO
function initScrollFeatures() {
    const backTop = document.querySelector("#backTop");
    if (!backTop) return;

    window.addEventListener("scroll", () => {
        backTop.classList.toggle("show", window.scrollY > 450);
    }, { passive: true }); // 'passive: true' melhora a performance da rolagem

    backTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

// 5. ANO AUTOMÁTICO NO RODAPÉ
function initFooterYear() {
    const yearEl = document.querySelector("#year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}
