document.addEventListener("DOMContentLoaded", () => {
    // Language Toggle Logic
    const langToggleBtn = document.getElementById("langToggle");
    const translatableElements = document.querySelectorAll("[data-en][data-th]");
    let currentLang = "en";

    langToggleBtn.addEventListener("click", () => {
        currentLang = currentLang === "en" ? "th" : "en";
        
        translatableElements.forEach(el => {
            if (currentLang === "en") {
                el.textContent = el.getAttribute("data-en");
            } else {
                el.textContent = el.getAttribute("data-th");
            }
        });
    });

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById("themeToggle");
    const rootElement = document.documentElement;

    themeToggleBtn.addEventListener("click", () => {
        rootElement.classList.toggle("light-mode");
    });
});