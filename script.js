const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

if (!themeToggle) {
    throw new Error("Tombol ganti tema tidak ditemukan.");
}

themeToggle.addEventListener("click", () => {
    const isDark = root.dataset.theme !== "dark";
    root.dataset.theme = isDark ? "dark" : "light";
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = `Tema: ${isDark ? "Gelap" : "Terang"}`;
});
