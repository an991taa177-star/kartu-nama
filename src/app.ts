interface Keahlian {
    nama: string;
    tingkat: string;
}

const STORAGE_KEY = "tema-kartu-nama";

function terapkanTema(tema: "dark" | "light", tombol: HTMLButtonElement): void {
    document.documentElement.setAttribute("data-theme", tema);
    const isDark = tema === "dark";
    tombol.setAttribute("aria-pressed", String(isDark));
    tombol.textContent = isDark ? "☀️ Terang" : "🌙 Gelap";
}

function inisialisasiTema(): void {
    const tombol = document.getElementById(
        "theme-toggle",
    ) as HTMLButtonElement | null;
    if (!tombol) return;

    let tersimpan: string | null = null;
    try {
        tersimpan = window.localStorage.getItem(STORAGE_KEY);
    } catch {
        tersimpan = null;
    }

    const preferGelap = window.matchMedia(
        "(prefers-color-scheme: dark)",
    ).matches;
    let temaAktif: "dark" | "light" =
        tersimpan === "dark" || tersimpan === "light"
            ? tersimpan
            : preferGelap
              ? "dark"
              : "light";

    terapkanTema(temaAktif, tombol);

    tombol.addEventListener("click", () => {
        temaAktif = temaAktif === "dark" ? "light" : "dark";
        terapkanTema(temaAktif, tombol);
        try {
            window.localStorage.setItem(STORAGE_KEY, temaAktif);
        } catch {
            // Abaikan kalau storage diblokir
        }
    });
}

async function muatKeahlian(): Promise<void> {
    const statusEl = document.getElementById("status-keahlian");
    const listEl = document.getElementById("daftar-keahlian");
    if (!statusEl || !listEl) return;

    try {
        const res = await fetch("keahlian.json");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data: Keahlian[] = await res.json();
        statusEl.textContent = `Menampilkan ${data.length} keahlian.`;
        listEl.replaceChildren();

        data.forEach((item) => {
            const li = document.createElement("li");
            li.className = "skill-card";

            const judul = document.createElement("strong");
            judul.textContent = item.nama;

            const tingkat = document.createElement("p");
            tingkat.textContent = `Tingkat: ${item.tingkat}`;

            li.append(judul, tingkat);
            listEl.appendChild(li);
        });
    } catch {
        statusEl.textContent = "Gagal memuat daftar keahlian.";
    }
}

inisialisasiTema();
muatKeahlian();
