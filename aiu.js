const AIU_PROGRAMS = {
  Asasi: [
    "Asasi Sastera",
    "Asasi Pengkomputeran"
  ],
  "Ijazah Sarjana Muda": [
    "Pentadbiran Perniagaan",
    "Pemasaran",
    "Pengurusan Sumber Manusia",
    "Ekonomi",
    "Pembangunan Sosial",
    "Kewangan Islam",
    "Politik dan Hubungan Antarabangsa",
    "Pentadbiran Perniagaan dan Sains Komputer",
    "Pendidikan Sekolah Rendah",
    "Pendidikan Awal Kanak-kanak",
    "Media dan Komunikasi",
    "Sains Komputer",
    "Sains Data",
    "Teknologi Maklumat (Keselamatan Siber)"
  ]
};

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const listAsasi = document.getElementById("aiuListAsasi");
  const listDegree = document.getElementById("aiuListDegree");

  const aiuForm = document.getElementById("aiuForm");
  const aiuName = document.getElementById("aiuName");
  const aiuPhone = document.getElementById("aiuPhone");
  const aiuQual = document.getElementById("aiuQual");
  const aiuLevel = document.getElementById("aiuLevel");
  const aiuProgram = document.getElementById("aiuProgram");
  const aiuFormError = document.getElementById("aiuFormError");
  const aiuFormSuccess = document.getElementById("aiuFormSuccess");
  const aiuSuccessSummary = document.getElementById("aiuSuccessSummary");
  const aiuRefNumber = document.getElementById("aiuRefNumber");
  const aiuWaLink = document.getElementById("aiuWaLink");
  const aiuResetBtn = document.getElementById("aiuResetBtn");
  const aiuFormCard = document.getElementById("daftar-aiu");

  const posterModal = document.getElementById("aiuPosterModal");
  const openPosterBtn = document.getElementById("openAiuPosterBtn");
  const closePosterBtn = document.getElementById("closeAiuPosterBtn");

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

  // 2. Render AIU program lists
  function renderList(container, level, items) {
    if (!container) return;
    container.innerHTML = items
      .map((prog) => {
        const fullName = level === "Asasi" ? prog : `Ijazah Sarjana Muda ${prog}`;
        return `
          <li>
            <span class="prog-item-name">${escapeHtml(prog)}</span>
            <button type="button" class="prog-pick-btn" data-level="${escapeHtml(level)}" data-prog="${escapeHtml(fullName)}">
              Mohon ›
            </button>
          </li>
        `;
      })
      .join("");
  }

  renderList(listAsasi, "Asasi", AIU_PROGRAMS.Asasi);
  renderList(listDegree, "Ijazah Sarjana Muda", AIU_PROGRAMS["Ijazah Sarjana Muda"]);

  // 3. Populate form dropdown
  function populateDropdown(filterLevel = "") {
    if (!aiuProgram) return;
    const prev = aiuProgram.value;
    aiuProgram.innerHTML = '<option value="">Pilih Program AIU Diminati</option>';

    const levels = filterLevel ? [filterLevel] : Object.keys(AIU_PROGRAMS);
    levels.forEach((lvl) => {
      const group = document.createElement("optgroup");
      group.label = lvl.toUpperCase();
      AIU_PROGRAMS[lvl].forEach((name) => {
        const fullName = lvl === "Asasi" ? name : `Ijazah Sarjana Muda ${name}`;
        const opt = document.createElement("option");
        opt.value = fullName;
        opt.textContent = filterLevel ? name : fullName;
        group.appendChild(opt);
      });
      aiuProgram.appendChild(group);
    });

    if (prev && Array.from(aiuProgram.options).some((o) => o.value === prev)) {
      aiuProgram.value = prev;
    }
  }

  populateDropdown();

  if (aiuLevel) {
    aiuLevel.addEventListener("change", () => {
      populateDropdown(aiuLevel.value);
    });
  }

  // 4. Filter tabs
  function applyCategoryFilter(filter) {
    document.querySelectorAll("[data-aiu-filter]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.aiuFilter === filter);
    });

    document.querySelectorAll("[data-aiu-category]").forEach((card) => {
      card.hidden = filter !== "Semua" && card.dataset.aiuCategory !== filter;
    });
  }

  document.querySelectorAll("[data-aiu-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyCategoryFilter(btn.dataset.aiuFilter || "Semua");
    });
  });

  document.querySelectorAll("[data-aiu-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      applyCategoryFilter(link.dataset.aiuTab || "Semua");
    });
  });

  // 5. Clicking "Mohon ›" on any program item pre-fills the form
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".prog-pick-btn");
    if (!btn) return;

    const level = btn.dataset.level || "";
    const prog = btn.dataset.prog || "";

    if (aiuLevel && level) {
      aiuLevel.value = level;
      populateDropdown(level);
    }
    if (aiuProgram && prog) {
      aiuProgram.value = prog;
    }

    if (aiuFormSuccess && !aiuFormSuccess.hidden) {
      aiuFormSuccess.hidden = true;
      aiuForm.hidden = false;
    }

    aiuFormCard.scrollIntoView({ behavior: "smooth", block: "center" });
    aiuFormCard.classList.add("highlight-pulse");
    setTimeout(() => {
      aiuFormCard.classList.remove("highlight-pulse");
      if (aiuName) aiuName.focus({ preventScroll: true });
    }, 650);
  });

  // 6. AIU Form submission
  if (aiuForm) {
    aiuForm.addEventListener("submit", (e) => {
      e.preventDefault();
      aiuFormError.textContent = "";

      const name = aiuName.value.trim();
      const phone = aiuPhone.value.trim();
      const qual = aiuQual.value;
      const prog = aiuProgram.value;

      if (name.length < 2) {
        aiuFormError.textContent = "Sila masukkan nama penuh anda.";
        aiuName.focus();
        return;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 9 || digitsOnly.length > 13) {
        aiuFormError.textContent = "Sila masukkan nombor telefon yang sah (cth: 012-3041979).";
        aiuPhone.focus();
        return;
      }

      const ref = `AIU-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      aiuRefNumber.textContent = ref;
      aiuSuccessSummary.innerHTML = `Terima kasih, <strong>${escapeHtml(name)}</strong>! Permohonan minat anda ke <strong>Albukhary International University (AIU)</strong>${prog ? ` (${escapeHtml(prog)})` : ""} telah direkodkan. Kaunselor PPM akan menghubungi anda di <strong>${escapeHtml(phone)}</strong>.`;

      const waMsg = `Salam PPM, saya ${name} (${phone})${qual ? `, kelayakan ${qual}` : ""} berminat memohon ke Albukhary International University (AIU) Sesi 2027${prog ? ` bagi program ${prog}` : ""}. No. Rujukan: ${ref}`;
      aiuWaLink.href = `https://wa.me/60123041979?text=${encodeURIComponent(waMsg)}`;

      aiuForm.hidden = true;
      aiuFormSuccess.hidden = false;
    });
  }

  if (aiuResetBtn) {
    aiuResetBtn.addEventListener("click", () => {
      aiuForm.reset();
      populateDropdown();
      aiuFormError.textContent = "";
      aiuFormSuccess.hidden = true;
      aiuForm.hidden = false;
    });
  }

  // 7. Poster Lightbox
  function closePosterModal() {
    if (!posterModal) return;
    posterModal.hidden = true;
    posterModal.setAttribute("aria-hidden", "true");
  }

  if (openPosterBtn && posterModal) {
    openPosterBtn.addEventListener("click", () => {
      posterModal.hidden = false;
      posterModal.setAttribute("aria-hidden", "false");
    });
  }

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
