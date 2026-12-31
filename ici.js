const ICI_PROGRAMS = [
  {
    category: "Pembinaan & Hartanah",
    badge: "Pembinaan",
    title: "Diploma Pengurusan Pembinaan",
    subtitle: "Diploma in Construction Management",
    duration: "2 tahun 5 bulan",
    entry: "Minimum 3 kepujian SPM termasuk Matematik dan lulus Bahasa Inggeris.",
    careers: [
      "Penyelia tapak pembinaan",
      "Eksekutif projek pembinaan",
      "Pegawai kawalan kualiti",
      "Pentadbir kontrak",
      "Usahawan kontraktor"
    ]
  },
  {
    category: "Pembinaan & Hartanah",
    badge: "Perniagaan",
    title: "Diploma Perniagaan",
    subtitle: "Diploma in Business",
    duration: "Sepenuh masa – 2 tahun 4 bulan | Separuh masa – 3 tahun 4 bulan",
    entry: "Minimum 3 kepujian SPM serta lulus Matematik dan Bahasa Inggeris.",
    careers: [
      "Eksekutif pentadbiran",
      "Eksekutif pemasaran",
      "Eksekutif jualan",
      "Eksekutif operasi",
      "Pegawai khidmat pelanggan",
      "Usahawan"
    ]
  },
  {
    category: "Pembinaan & Hartanah",
    badge: "Hartanah & APEL",
    title: "Diploma Eksekutif Agensi Hartanah",
    subtitle: "Executive Diploma in Real Estate Agency",
    duration: "2 hingga 3 tahun (tertakluk kepada kelayakan APEL.C)",
    entry: "SPM minimum 3 kepujian; atau STPM minimum satu gred C; atau Sijil Tahap 3 yang diiktiraf; atau Kelayakan melalui APEL.A.",
    careers: [
      "Perunding hartanah",
      "Eksekutif pemasaran hartanah",
      "Eksekutif pengurusan hartanah",
      "Pentadbir hartanah",
      "Laluan profesional sebagai ejen hartanah berdaftar (tertakluk syarat LPPEH)"
    ]
  },
  {
    category: "Digital & Kewangan",
    badge: "Hartanah & Kewangan",
    title: "Diploma in Real Estate Investment and Finance",
    subtitle: "Pelaburan & Kewangan Hartanah",
    duration: "2 tahun 4 bulan (termasuk latihan industri)",
    entry: "Minimum 3 kepujian SPM termasuk Matematik dan lulus Bahasa Inggeris.",
    careers: [
      "Eksekutif pelaburan hartanah",
      "Penganalisis kewangan hartanah",
      "Perunding hartanah",
      "Pegawai pengurusan aset",
      "Usahawan hartanah"
    ]
  },
  {
    category: "Digital & Kewangan",
    badge: "Teknologi Digital",
    title: "Diploma in Computer Science",
    subtitle: "Sains Komputer",
    duration: "2 tahun 4 bulan (termasuk latihan industri)",
    entry: "Minimum 3 kepujian SPM termasuk Matematik dan lulus Bahasa Inggeris.",
    careers: [
      "Pembangun perisian",
      "Pengatur cara (Programmer)",
      "Penganalisis sistem",
      "Pentadbir pangkalan data",
      "Jurutera perisian (Sokongan)"
    ]
  },
  {
    category: "Digital & Kewangan",
    badge: "Teknologi Digital",
    title: "Diploma in Information Technology",
    subtitle: "Teknologi Maklumat",
    duration: "2 tahun 4 bulan (termasuk latihan industri)",
    entry: "Minimum 3 kepujian SPM termasuk Matematik dan lulus Bahasa Inggeris.",
    careers: [
      "Pentadbir rangkaian (Network Admin)",
      "Sokongan IT (IT Support)",
      "Pentadbir sistem",
      "Teknikal infrastruktur IT",
      "Pegawai operasi IT"
    ]
  },
  {
    category: "Digital & Kewangan",
    badge: "Kecerdasan Buatan (AI)",
    title: "Diploma in Applied Artificial Intelligence",
    subtitle: "Kecerdasan Buatan Gunaan",
    duration: "2 tahun 4 bulan (termasuk latihan industri)",
    entry: "Minimum 3 kepujian SPM termasuk Matematik dan lulus Bahasa Inggeris.",
    careers: [
      "Pembangun aplikasi AI",
      "Penganalisis data (Data Analyst)",
      "Juruteknik kecerdasan buatan",
      "Penyelesai automasi pintar",
      "Usahawan teknologi (AI)"
    ]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const iciProgramsGrid = document.getElementById("iciProgramsGrid");
  const iciForm = document.getElementById("iciForm");
  const iciName = document.getElementById("iciName");
  const iciPhone = document.getElementById("iciPhone");
  const iciQual = document.getElementById("iciQual");
  const iciProgram = document.getElementById("iciProgram");
  const iciMode = document.getElementById("iciMode");
  const iciFormError = document.getElementById("iciFormError");
  const iciFormSuccess = document.getElementById("iciFormSuccess");
  const iciSuccessSummary = document.getElementById("iciSuccessSummary");
  const iciRefNumber = document.getElementById("iciRefNumber");
  const iciWaLink = document.getElementById("iciWaLink");
  const iciResetBtn = document.getElementById("iciResetBtn");
  const iciFormCard = document.getElementById("daftar-ici");

  const posterModal = document.getElementById("iciPosterModal");
  const modalPosterImg = document.getElementById("iciModalPosterImg");
  const closePosterBtn = document.getElementById("closeIciPosterBtn");

  let activeFilter = "Semua";

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // 1. Mobile drawer & dropdowns
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileDrawer.querySelectorAll(".mobile-dropdown-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const parent = trigger.closest(".mobile-dropdown");
        const menu = parent ? parent.querySelector(".mobile-dropdown-menu") : null;
        if (!parent || !menu) return;
        const isExpanded = parent.classList.toggle("open");
        trigger.setAttribute("aria-expanded", String(isExpanded));
        menu.hidden = !isExpanded;
      });
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  // 2. Render ICI Diploma cards
  function renderIciPrograms() {
    if (!iciProgramsGrid) return;
    const list = ICI_PROGRAMS.filter(
      (p) => activeFilter === "Semua" || p.category === activeFilter
    );

    iciProgramsGrid.innerHTML = list
      .map(
        (p) => `
          <article class="ici-prog-card">
            <div class="ici-card-head">
              <span class="ici-card-badge">${escapeHtml(p.badge)}</span>
              <h3>${escapeHtml(p.title)}</h3>
              <p class="ici-card-sub">${escapeHtml(p.subtitle)}</p>
            </div>
            <div class="ici-card-body">
              <div class="ici-detail-block">
                <strong>📅 Tempoh Pengajian:</strong>
                <p>${escapeHtml(p.duration)}</p>
              </div>
              <div class="ici-detail-block">
                <strong>✅ Syarat Kemasukan:</strong>
                <p>${escapeHtml(p.entry)}</p>
              </div>
              <div class="ici-detail-block">
                <strong>💼 Peluang Kerjaya:</strong>
                <ul class="ici-career-list">
                  ${p.careers.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
                </ul>
              </div>
              <button type="button" class="btn btn-gold-soft ici-pick-btn" data-prog="${escapeHtml(p.title)}">
                Mohon Program Ini ›
              </button>
            </div>
          </article>
        `
      )
      .join("");

    document.querySelectorAll("[data-ici-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.iciFilter === activeFilter);
    });
  }

  renderIciPrograms();

  // 3. Populate program dropdown
  if (iciProgram) {
    ICI_PROGRAMS.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.title;
      opt.textContent = p.title;
      iciProgram.appendChild(opt);
    });
  }

  // 4. Filter tabs & menu tab triggers
  document.querySelectorAll("[data-ici-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.iciFilter || "Semua";
      renderIciPrograms();
    });
  });

  document.querySelectorAll("[data-ici-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      activeFilter = link.dataset.iciTab || "Semua";
      renderIciPrograms();
    });
  });

  // 5. Clicking "Mohon Program Ini ›" prefills form
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".ici-pick-btn");
    if (!btn) return;

    const prog = btn.dataset.prog || "";
    if (iciProgram && prog) iciProgram.value = prog;

    if (iciFormSuccess && !iciFormSuccess.hidden) {
      iciFormSuccess.hidden = true;
      iciForm.hidden = false;
    }

    iciFormCard.scrollIntoView({ behavior: "smooth", block: "center" });
    iciFormCard.classList.add("highlight-pulse");
    setTimeout(() => {
      iciFormCard.classList.remove("highlight-pulse");
      if (iciName) iciName.focus({ preventScroll: true });
    }, 650);
  });

  // 6. ICI Form submission
  if (iciForm) {
    iciForm.addEventListener("submit", (e) => {
      e.preventDefault();
      iciFormError.textContent = "";

      const name = iciName.value.trim();
      const phone = iciPhone.value.trim();
      const qual = iciQual.value;
      const prog = iciProgram.value;
      const mode = iciMode.value;

      if (name.length < 2) {
        iciFormError.textContent = "Sila masukkan nama penuh anda.";
        iciName.focus();
        return;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 9 || digitsOnly.length > 13) {
        iciFormError.textContent = "Sila masukkan nombor telefon yang sah (cth: 012-3041979).";
        iciPhone.focus();
        return;
      }

      const ref = `ICI-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      iciRefNumber.textContent = ref;
      iciSuccessSummary.innerHTML = `Terima kasih, <strong>${escapeHtml(name)}</strong>! Permohonan minat anda ke <strong>International College Imperia (ICI)</strong>${prog ? ` (${escapeHtml(prog)})` : ""} telah direkodkan. Kaunselor PPM akan menghubungi anda di <strong>${escapeHtml(phone)}</strong>.`;

      const waMsg = `Salam PPM, saya ${name} (${phone})${qual ? `, kelayakan ${qual}` : ""} berminat memohon ke International College Imperia (ICI) Sesi 2027${prog ? ` bagi program ${prog}` : ""}${mode ? ` [${mode}]` : ""}. No. Rujukan: ${ref}`;
      iciWaLink.href = `https://wa.me/60123041979?text=${encodeURIComponent(waMsg)}`;

      iciForm.hidden = true;
      iciFormSuccess.hidden = false;
    });
  }

  if (iciResetBtn) {
    iciResetBtn.addEventListener("click", () => {
      iciForm.reset();
      iciFormError.textContent = "";
      iciFormSuccess.hidden = true;
      iciForm.hidden = false;
    });
  }

  // 7. Poster Lightbox for both ICI posters
  function closePosterModal() {
    if (!posterModal) return;
    posterModal.hidden = true;
    posterModal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".ici-poster-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!posterModal || !modalPosterImg) return;
      modalPosterImg.src = btn.dataset.posterSrc || "assets/images/ici-poster-1.jpg";
      modalPosterImg.alt = btn.dataset.posterAlt || "Poster Rasmi ICI";
      posterModal.hidden = false;
      posterModal.setAttribute("aria-hidden", "false");
    });
  });

  if (closePosterBtn) closePosterBtn.addEventListener("click", closePosterModal);
  if (posterModal) {
    posterModal.addEventListener("click", (e) => {
      if (e.target === posterModal) closePosterModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePosterModal();
  });
});
