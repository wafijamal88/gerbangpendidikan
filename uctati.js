const UCTATI_PROGRAMS = {
  Asasi: [
    "Kejuruteraan",
    "Teknologi Maklumat"
  ],
  Diploma: [
    "Teknologi Kejuruteraan Kimia",
    "Teknologi Elektrik",
    "Teknologi Penyelenggaraan Automotif",
    "Teknologi Automasi Industri",
    "Teknologi Mekanikal Industri",
    "Teknologi Polimer Industri",
    "Teknologi Kejuruteraan (Ujian Tanpa Musnah)",
    "Sains Komputer",
    "Teknologi Maklumat",
    "Reka Bentuk Grafik Digital",
    "Pengurusan Teknologi Perakaunan",
    "Pengurusan Teknologi Keusahawanan",
    "Pendidikan Awal Kanak-Kanak",
    "Rekreasi Sukan"
  ],
  "Ijazah Sarjana Muda": [
    "Teknologi Kejuruteraan Kimia",
    "Teknologi Kejuruteraan Elektrik",
    "Teknologi Kejuruteraan Mekatronik",
    "Teknologi Kejuruteraan Pembuatan",
    "Teknologi Kejuruteraan Polimer",
    "Teknologi Pengurusan Industri",
    "Sains Komputer",
    "Rangkaian dan Keselamatan Komputer",
    "Teknologi Maklumat dan Pengurusan Perniagaan",
    "Reka Bentuk Grafik Digital",
    "Pengurusan Perniagaan"
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const listAsasi = document.getElementById("listAsasi");
  const listDiploma = document.getElementById("listDiploma");
  const listDegree = document.getElementById("listDegree");

  const uctatiForm = document.getElementById("uctatiForm");
  const uctatiName = document.getElementById("uctatiName");
  const uctatiPhone = document.getElementById("uctatiPhone");
  const uctatiQual = document.getElementById("uctatiQual");
  const uctatiLevel = document.getElementById("uctatiLevel");
  const uctatiProgram = document.getElementById("uctatiProgram");
  const uctatiFormError = document.getElementById("uctatiFormError");
  const uctatiFormSuccess = document.getElementById("uctatiFormSuccess");
  const uctatiSuccessSummary = document.getElementById("uctatiSuccessSummary");
  const uctatiRefNumber = document.getElementById("uctatiRefNumber");
  const uctatiWaLink = document.getElementById("uctatiWaLink");
  const uctatiResetBtn = document.getElementById("uctatiResetBtn");
  const uctatiFormCard = document.getElementById("daftar-uctati");

  const posterModal = document.getElementById("posterModal");
  const openPosterModalBtn = document.getElementById("openPosterModalBtn");
  const closePosterModalBtn = document.getElementById("closePosterModalBtn");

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

  // 2. Render program lists in each category card
  function renderList(container, level, items) {
    if (!container) return;
    container.innerHTML = items
      .map(
        (prog) => `
          <li>
            <span class="prog-item-name">${escapeHtml(prog)}</span>
            <button type="button" class="prog-pick-btn" data-level="${escapeHtml(level)}" data-prog="${escapeHtml(`${level} ${prog}`)}">
              Mohon ›
            </button>
          </li>
        `
      )
      .join("");
  }

  renderList(listAsasi, "Asasi", UCTATI_PROGRAMS.Asasi);
  renderList(listDiploma, "Diploma", UCTATI_PROGRAMS.Diploma);
  renderList(listDegree, "Ijazah Sarjana Muda", UCTATI_PROGRAMS["Ijazah Sarjana Muda"]);

  // 3. Populate form dropdown
  function populateDropdown(filterLevel = "") {
    if (!uctatiProgram) return;
    const prev = uctatiProgram.value;
    uctatiProgram.innerHTML = '<option value="">Pilih Bidang Pengajian UC TATI</option>';

    const levels = filterLevel ? [filterLevel] : Object.keys(UCTATI_PROGRAMS);
    levels.forEach((lvl) => {
      const group = document.createElement("optgroup");
      group.label = lvl.toUpperCase();
      UCTATI_PROGRAMS[lvl].forEach((name) => {
        const fullName = `${lvl} ${name}`;
        const opt = document.createElement("option");
        opt.value = fullName;
        opt.textContent = filterLevel ? name : fullName;
        group.appendChild(opt);
      });
      uctatiProgram.appendChild(group);
    });

    if (prev && Array.from(uctatiProgram.options).some((o) => o.value === prev)) {
      uctatiProgram.value = prev;
    }
  }

  populateDropdown();

  if (uctatiLevel) {
    uctatiLevel.addEventListener("change", () => {
      populateDropdown(uctatiLevel.value);
    });
  }

  // 4. Category filter pills & dropdown triggers
  function applyCategoryFilter(filter) {
    document.querySelectorAll("[data-uctati-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.uctatiFilter === filter);
    });

    document.querySelectorAll(".uctati-cat-card").forEach((card) => {
      card.hidden = filter !== "Semua" && card.dataset.category !== filter;
    });
  }

  document.querySelectorAll("[data-uctati-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyCategoryFilter(btn.dataset.uctatiFilter || "Semua");
    });
  });

  document.querySelectorAll("[data-uctati-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      applyCategoryFilter(link.dataset.uctatiTab || "Semua");
    });
  });

  // 5. Clicking "Mohon ›" on any program item pre-fills the form
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".prog-pick-btn");
    if (!btn) return;

    const level = btn.dataset.level || "";
    const prog = btn.dataset.prog || "";

    if (uctatiLevel && level) {
      uctatiLevel.value = level;
      populateDropdown(level);
    }
    if (uctatiProgram && prog) {
      uctatiProgram.value = prog;
    }

    if (uctatiFormSuccess && !uctatiFormSuccess.hidden) {
      uctatiFormSuccess.hidden = true;
      uctatiForm.hidden = false;
    }

    uctatiFormCard.scrollIntoView({ behavior: "smooth", block: "center" });
    uctatiFormCard.classList.add("highlight-pulse");
    setTimeout(() => {
      uctatiFormCard.classList.remove("highlight-pulse");
      if (uctatiName) uctatiName.focus({ preventScroll: true });
    }, 650);
  });

  // 6. UC TATI Form submission
  if (uctatiForm) {
    uctatiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      uctatiFormError.textContent = "";

      const name = uctatiName.value.trim();
      const phone = uctatiPhone.value.trim();
      const qual = uctatiQual.value;
      const prog = uctatiProgram.value;

      if (name.length < 2) {
        uctatiFormError.textContent = "Sila masukkan nama penuh anda.";
        uctatiName.focus();
        return;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 9 || digitsOnly.length > 13) {
        uctatiFormError.textContent = "Sila masukkan nombor telefon yang sah (cth: 012-3041979).";
        uctatiPhone.focus();
        return;
      }

      const ref = `UCTATI-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      uctatiRefNumber.textContent = ref;
      uctatiSuccessSummary.innerHTML = `Terima kasih, <strong>${escapeHtml(name)}</strong>! Permohonan minat anda ke <strong>UC TATI</strong>${prog ? ` (${escapeHtml(prog)})` : ""} telah direkodkan. Kaunselor PPM akan menghubungi anda di <strong>${escapeHtml(phone)}</strong>.`;

      const waMsg = `Salam PPM, saya ${name} (${phone})${qual ? `, kelayakan ${qual}` : ""} berminat memohon ke UC TATI Sesi 2027${prog ? ` bagi program ${prog}` : ""}. No. Rujukan: ${ref}`;
      uctatiWaLink.href = `https://wa.me/60123041979?text=${encodeURIComponent(waMsg)}`;

      uctatiForm.hidden = true;
      uctatiFormSuccess.hidden = false;
    });
  }

  if (uctatiResetBtn) {
    uctatiResetBtn.addEventListener("click", () => {
      uctatiForm.reset();
      populateDropdown();
      uctatiFormError.textContent = "";
      uctatiFormSuccess.hidden = true;
      uctatiForm.hidden = false;
    });
  }

  // 7. Poster Lightbox
  function closePosterModal() {
    if (!posterModal) return;
    posterModal.hidden = true;
    posterModal.setAttribute("aria-hidden", "true");
  }

  if (openPosterModalBtn && posterModal) {
    openPosterModalBtn.addEventListener("click", () => {
      posterModal.hidden = false;
      posterModal.setAttribute("aria-hidden", "false");
    });
  }

  if (closePosterModalBtn) closePosterModalBtn.addEventListener("click", closePosterModal);
  if (posterModal) {
    posterModal.addEventListener("click", (e) => {
      if (e.target === posterModal) closePosterModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closePosterModal();
  });
});
