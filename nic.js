const NIC_PROGRAMS = [
  { name: "Diploma Pengurusan Penjagaan Kesihatan", icon: "🩺", tag: "Kesihatan" },
  { name: "Diploma Pengurusan Sumber Manusia", icon: "👥", tag: "Pengurusan" },
  { name: "Diploma Pendidikan Awal Kanak-kanak", icon: "🧸", tag: "Pendidikan" },
  { name: "Diploma Keselamatan dan Kesihatan Pekerja (OSH)", icon: "🦺", tag: "Industri & OSH" },
  { name: "Diploma Pengurusan Perniagaan", icon: "📈", tag: "Perniagaan" },
  { name: "Diploma Pengurusan Industri Halal", icon: "🌙", tag: "Industri Halal" },
  { name: "Diploma Psikologi", icon: "🧠", tag: "Sains Sosial" }
];

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");

  const nicProgramsGrid = document.getElementById("nicProgramsGrid");
  const nicForm = document.getElementById("nicForm");
  const nicName = document.getElementById("nicName");
  const nicPhone = document.getElementById("nicPhone");
  const nicQual = document.getElementById("nicQual");
  const nicProgram = document.getElementById("nicProgram");
  const nicStr = document.getElementById("nicStr");
  const nicFormError = document.getElementById("nicFormError");
  const nicFormSuccess = document.getElementById("nicFormSuccess");
  const nicSuccessSummary = document.getElementById("nicSuccessSummary");
  const nicRefNumber = document.getElementById("nicRefNumber");
  const nicWaLink = document.getElementById("nicWaLink");
  const nicResetBtn = document.getElementById("nicResetBtn");
  const nicFormCard = document.getElementById("daftar-nic");

  const posterModal = document.getElementById("nicPosterModal");
  const openPosterBtn = document.getElementById("openNicPosterBtn");
  const closePosterBtn = document.getElementById("closeNicPosterBtn");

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

  // 2. Render 7 NIC Diploma cards
  if (nicProgramsGrid) {
    nicProgramsGrid.innerHTML = NIC_PROGRAMS.map(
      (p) => `
        <article class="nic-prog-card">
          <div class="nic-prog-top">
            <span class="nic-prog-icon" aria-hidden="true">${p.icon}</span>
            <span class="nic-prog-tag">${escapeHtml(p.tag)}</span>
          </div>
          <h3>${escapeHtml(p.name)}</h3>
          <div class="nic-prog-meta">Akreditasi MQA • Lepasan SPM (Min. 3 Kepujian)</div>
          <button type="button" class="btn btn-gold-soft nic-pick-btn" data-prog="${escapeHtml(p.name)}">
            Mohon Program Ini ›
          </button>
        </article>
      `
    ).join("");
  }

  // 3. Populate program dropdown
  if (nicProgram) {
    NIC_PROGRAMS.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.name;
      opt.textContent = p.name;
      nicProgram.appendChild(opt);
    });
  }

  // 4. Clicking "Mohon Program Ini ›" prefills form
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".nic-pick-btn");
    if (!btn) return;

    const prog = btn.dataset.prog || "";
    if (nicProgram && prog) nicProgram.value = prog;

    if (nicFormSuccess && !nicFormSuccess.hidden) {
      nicFormSuccess.hidden = true;
      nicForm.hidden = false;
    }

    nicFormCard.scrollIntoView({ behavior: "smooth", block: "center" });
    nicFormCard.classList.add("highlight-pulse");
    setTimeout(() => {
      nicFormCard.classList.remove("highlight-pulse");
      if (nicName) nicName.focus({ preventScroll: true });
    }, 650);
  });

  // 5. NIC Form validation & submission
  if (nicForm) {
    nicForm.addEventListener("submit", (e) => {
      e.preventDefault();
      nicFormError.textContent = "";

      const name = nicName.value.trim();
      const phone = nicPhone.value.trim();
      const qual = nicQual.value;
      const prog = nicProgram.value;
      const strStatus = nicStr.value;

      if (name.length < 2) {
        nicFormError.textContent = "Sila masukkan nama penuh anda.";
        nicName.focus();
        return;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 9 || digitsOnly.length > 13) {
        nicFormError.textContent = "Sila masukkan nombor telefon yang sah (cth: 012-3041979).";
        nicPhone.focus();
        return;
      }

      const ref = `NIC-2027-${Math.floor(1000 + Math.random() * 9000)}`;
      nicRefNumber.textContent = ref;
      nicSuccessSummary.innerHTML = `Terima kasih, <strong>${escapeHtml(name)}</strong>! Permohonan minat anda ke <strong>Kolej Bersepadu Nasional (NIC)</strong>${prog ? ` (${escapeHtml(prog)})` : ""} telah direkodkan. Kaunselor PPM akan menghubungi anda di <strong>${escapeHtml(phone)}</strong>.`;

      const waMsg = `Salam PPM, saya ${name} (${phone})${qual ? `, kelayakan ${qual}` : ""} berminat memohon ke Kolej Bersepadu Nasional (NIC) Sesi 2027${prog ? ` bagi program ${prog}` : ""}${strStatus ? ` [${strStatus}]` : ""}. No. Rujukan: ${ref}`;
      nicWaLink.href = `https://wa.me/60123041979?text=${encodeURIComponent(waMsg)}`;

      nicForm.hidden = true;
      nicFormSuccess.hidden = false;
    });
  }

  if (nicResetBtn) {
    nicResetBtn.addEventListener("click", () => {
      nicForm.reset();
      nicFormError.textContent = "";
      nicFormSuccess.hidden = true;
      nicForm.hidden = false;
    });
  }

  // 6. Poster Lightbox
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
