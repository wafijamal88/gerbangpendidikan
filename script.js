const PROGRAMS = [
  // ASASI (2)
  { level: "Asasi", name: "Kejuruteraan", fullName: "Asasi Kejuruteraan", duration: "1 Tahun", req: "SPM", img: "assets/images/prog-engineering.jpg", featured: true },
  { level: "Asasi", name: "Teknologi Maklumat", fullName: "Asasi Teknologi Maklumat", duration: "1 Tahun", req: "SPM", img: "assets/images/prog-it.jpg", featured: true },

  // DIPLOMA (14)
  { level: "Diploma", name: "Teknologi Kejuruteraan Kimia", fullName: "Diploma Teknologi Kejuruteraan Kimia", duration: "2.5 - 3 Tahun", req: "SPM", img: "assets/images/prog-engineering.jpg", featured: true },
  { level: "Diploma", name: "Teknologi Elektrik", fullName: "Diploma Teknologi Elektrik", duration: "2.5 - 3 Tahun", req: "SPM", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Diploma", name: "Teknologi Penyelenggaraan Automotif", fullName: "Diploma Teknologi Penyelenggaraan Automotif", duration: "2.5 - 3 Tahun", req: "SPM", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Diploma", name: "Teknologi Automasi Industri", fullName: "Diploma Teknologi Automasi Industri", duration: "2.5 - 3 Tahun", req: "SPM", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Diploma", name: "Teknologi Mekanikal Industri", fullName: "Diploma Teknologi Mekanikal Industri", duration: "2.5 - 3 Tahun", req: "SPM", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Diploma", name: "Teknologi Polimer Industri", fullName: "Diploma Teknologi Polimer Industri", duration: "2.5 - 3 Tahun", req: "SPM", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Diploma", name: "Teknologi Kejuruteraan (Ujian Tanpa Musnah)", fullName: "Diploma Teknologi Kejuruteraan (Ujian Tanpa Musnah)", duration: "2.5 - 3 Tahun", req: "SPM", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Diploma", name: "Sains Komputer", fullName: "Diploma Sains Komputer", duration: "2.5 Tahun", req: "SPM", img: "assets/images/prog-it.jpg", featured: true },
  { level: "Diploma", name: "Teknologi Maklumat", fullName: "Diploma Teknologi Maklumat", duration: "2.5 Tahun", req: "SPM", img: "assets/images/prog-it.jpg", featured: false },
  { level: "Diploma", name: "Reka Bentuk Grafik Digital", fullName: "Diploma Reka Bentuk Grafik Digital", duration: "2.5 Tahun", req: "SPM", img: "assets/images/prog-multimedia.jpg", featured: true },
  { level: "Diploma", name: "Pengurusan Teknologi Perakaunan", fullName: "Diploma Pengurusan Teknologi Perakaunan", duration: "2.5 Tahun", req: "SPM", img: "assets/images/prog-accounting.jpg", featured: false },
  { level: "Diploma", name: "Pengurusan Teknologi Keusahawanan", fullName: "Diploma Pengurusan Teknologi Keusahawanan", duration: "2.5 Tahun", req: "SPM", img: "assets/images/prog-business.svg", featured: false },
  { level: "Diploma", name: "Pendidikan Awal Kanak-Kanak", fullName: "Diploma Pendidikan Awal Kanak-Kanak", duration: "2.5 Tahun", req: "SPM", img: "assets/images/prog-ece.svg", featured: false },
  { level: "Diploma", name: "Rekreasi Sukan", fullName: "Diploma Rekreasi Sukan", duration: "2.5 Tahun", req: "SPM", img: "assets/images/prog-business.svg", featured: false },

  // IJAZAH SARJANA MUDA (11)
  { level: "Ijazah Sarjana Muda", name: "Teknologi Kejuruteraan Kimia", fullName: "Ijazah Sarjana Muda Teknologi Kejuruteraan Kimia", duration: "3 - 4 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Teknologi Kejuruteraan Elektrik", fullName: "Ijazah Sarjana Muda Teknologi Kejuruteraan Elektrik", duration: "3 - 4 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Teknologi Kejuruteraan Mekatronik", fullName: "Ijazah Sarjana Muda Teknologi Kejuruteraan Mekatronik", duration: "3 - 4 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-engineering.jpg", featured: true },
  { level: "Ijazah Sarjana Muda", name: "Teknologi Kejuruteraan Pembuatan", fullName: "Ijazah Sarjana Muda Teknologi Kejuruteraan Pembuatan", duration: "3 - 4 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Teknologi Kejuruteraan Polimer", fullName: "Ijazah Sarjana Muda Teknologi Kejuruteraan Polimer", duration: "3 - 4 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-engineering.jpg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Teknologi Pengurusan Industri", fullName: "Ijazah Sarjana Muda Teknologi Pengurusan Industri", duration: "3 - 4 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-business.svg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Sains Komputer", fullName: "Ijazah Sarjana Muda Sains Komputer", duration: "3 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-it.jpg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Rangkaian dan Keselamatan Komputer", fullName: "Ijazah Sarjana Muda Rangkaian dan Keselamatan Komputer", duration: "3 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-it.jpg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Teknologi Maklumat dan Pengurusan Perniagaan", fullName: "Ijazah Sarjana Muda Teknologi Maklumat dan Pengurusan Perniagaan", duration: "3 - 4 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-accounting.jpg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Reka Bentuk Grafik Digital", fullName: "Ijazah Sarjana Muda Reka Bentuk Grafik Digital", duration: "3 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-multimedia.jpg", featured: false },
  { level: "Ijazah Sarjana Muda", name: "Pengurusan Perniagaan", fullName: "Ijazah Sarjana Muda Pengurusan Perniagaan", duration: "3 - 4 Tahun", req: "Asasi/STPM/Diploma", img: "assets/images/prog-business.svg", featured: false }
];

document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const interestForm = document.getElementById("interestForm");
  const formSuccess = document.getElementById("formSuccess");
  const formError = document.getElementById("formError");
  const formCard = document.getElementById("daftar-minat");
  const resetFormBtn = document.getElementById("resetFormBtn");
  const studyLevelSelect = document.getElementById("studyLevel");
  const programChoiceSelect = document.getElementById("programChoice");
  const fullNameInput = document.getElementById("fullName");

  const programsGrid = document.getElementById("programsGrid");
  const toggleAllProgramsBtn = document.getElementById("toggleAllProgramsBtn");

  const infoModal = document.getElementById("infoModal");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  let activeLevel = "Semua";
  let showAll = false;

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  // 1. Mobile navigation toggle
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = mobileDrawer.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.setAttribute("aria-hidden", "true");
      });
    });
  }

  // 2. Populate form program dropdown (grouped by level or filtered by selected studyLevel)
  function populateProgramSelect(filterLevel = "") {
    if (!programChoiceSelect) return;
    const prevValue = programChoiceSelect.value;
    programChoiceSelect.innerHTML = '<option value="">Program Diminati</option>';

    const levels = filterLevel ? [filterLevel] : ["Asasi", "Diploma", "Ijazah Sarjana Muda"];
    levels.forEach((lvl) => {
      const group = document.createElement("optgroup");
      group.label = lvl.toUpperCase();
      PROGRAMS.filter((p) => p.level === lvl).forEach((p) => {
        const opt = document.createElement("option");
        opt.value = p.fullName;
        opt.textContent = filterLevel ? p.name : p.fullName;
        group.appendChild(opt);
      });
      programChoiceSelect.appendChild(group);
    });

    if (prevValue && Array.from(programChoiceSelect.options).some((o) => o.value === prevValue)) {
      programChoiceSelect.value = prevValue;
    }
  }

  if (studyLevelSelect) {
    studyLevelSelect.addEventListener("change", () => {
      populateProgramSelect(studyLevelSelect.value);
    });
  }

  // 3. Render program cards & bind "Mohon Sekarang"
  function renderPrograms() {
    if (!programsGrid) return;

    const visibleList = PROGRAMS.filter((p) => {
      if (activeLevel !== "Semua") return p.level === activeLevel;
      return showAll || p.featured;
    });

    programsGrid.innerHTML = visibleList
      .map(
        (p) => `
          <article class="program-card" data-level="${escapeHtml(p.level)}" data-program="${escapeHtml(p.fullName)}">
            <div class="program-thumb">
              <span class="program-level-badge">${escapeHtml(p.level === "Ijazah Sarjana Muda" ? "Ijazah" : p.level)}</span>
              <img src="${escapeHtml(p.img)}" alt="${escapeHtml(p.fullName)}" loading="lazy" />
            </div>
            <div class="program-body">
              <h3>${escapeHtml(p.name)}</h3>
              <ul class="program-meta">
                <li>
                  <svg viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="#C89B3C" stroke-width="1.4"/><path d="M8 4.8V8.2L10.3 9.5" stroke="#C89B3C" stroke-width="1.4" stroke-linecap="round"/></svg>
                  <span><strong>Tempoh:</strong> ${escapeHtml(p.duration)}</span>
                </li>
                <li>
                  <svg viewBox="0 0 16 16" fill="none"><path d="M8 3L2 6L8 9L14 6L8 3Z" stroke="#C89B3C" stroke-width="1.4" stroke-linejoin="round"/><path d="M4.5 7.5V11C4.5 11 6 12.5 8 12.5C10 12.5 11.5 11 11.5 11V7.5" stroke="#C89B3C" stroke-width="1.4"/></svg>
                  <span><strong>Kelayakan:</strong> ${escapeHtml(p.req)}</span>
                </li>
              </ul>
              <button type="button" class="btn btn-gold-soft apply-program-btn">Mohon Sekarang</button>
            </div>
          </article>
        `
      )
      .join("");

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === activeLevel);
    });

    if (toggleAllProgramsBtn) {
      if (activeLevel !== "Semua") {
        toggleAllProgramsBtn.hidden = true;
      } else {
        toggleAllProgramsBtn.hidden = false;
        toggleAllProgramsBtn.innerHTML = showAll
          ? 'Tutup Senarai Penuh <span>‹</span>'
          : `Lihat Semua ${PROGRAMS.length} Program <span>›</span>`;
      }
    }

    programsGrid.querySelectorAll(".apply-program-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".program-card");
        if (!card) return;

        const prog = card.dataset.program || "";
        const level = card.dataset.level || "";

        if (studyLevelSelect && level) {
          studyLevelSelect.value = level;
          populateProgramSelect(level);
        }

        if (programChoiceSelect && prog) {
          programChoiceSelect.value = prog;
        }

        if (formSuccess && !formSuccess.hidden) {
          formSuccess.hidden = true;
          interestForm.hidden = false;
        }

        formCard.scrollIntoView({ behavior: "smooth", block: "center" });
        formCard.classList.add("highlight-pulse");
        setTimeout(() => {
          formCard.classList.remove("highlight-pulse");
          if (fullNameInput) fullNameInput.focus({ preventScroll: true });
        }, 650);
      });
    });
  }

  function applyProgramFilter(level) {
    activeLevel = level || "Semua";
    if (activeLevel === "Semua" && showAll === false) {
      // Keep default featured view unless expanded via toggle button
    }
    renderPrograms();
  }

  if (toggleAllProgramsBtn) {
    toggleAllProgramsBtn.addEventListener("click", () => {
      activeLevel = "Semua";
      showAll = !showAll;
      renderPrograms();
    });
  }

  document.querySelectorAll("[data-filter]").forEach((el) => {
    el.addEventListener("click", () => {
      applyProgramFilter(el.dataset.filter || "Semua");
    });
  });

  populateProgramSelect();
  renderPrograms();

  // 4. Registration Form validation & submission
  if (interestForm) {
    interestForm.addEventListener("submit", (e) => {
      e.preventDefault();
      formError.textContent = "";

      const fullName = fullNameInput.value.trim();
      const phone = document.getElementById("phone").value.trim();
      const email = document.getElementById("email").value.trim();
      const program = programChoiceSelect.value;

      if (fullName.length < 2) {
        formError.textContent = "Sila masukkan nama penuh anda.";
        fullNameInput.focus();
        return;
      }

      const digitsOnly = phone.replace(/\D/g, "");
      if (digitsOnly.length < 9 || digitsOnly.length > 13) {
        formError.textContent = "Sila masukkan nombor telefon Malaysia yang sah (cth: 012-3456788).";
        document.getElementById("phone").focus();
        return;
      }

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formError.textContent = "Format alamat emel tidak sah.";
        document.getElementById("email").focus();
        return;
      }

      const refId = `PPM-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      document.getElementById("refNumber").textContent = refId;
      document.getElementById("successSummary").innerHTML =
        `Terima kasih, <strong>${escapeHtml(fullName)}</strong>! Permohonan anda${program ? ` untuk <strong>${escapeHtml(program)}</strong>` : ""} telah direkodkan. Kaunselor <strong>ppm.edu.my</strong> akan menghubungi anda di <strong>${escapeHtml(phone)}</strong>.`;

      interestForm.hidden = true;
      formSuccess.hidden = false;
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener("click", () => {
      interestForm.reset();
      populateProgramSelect();
      formError.textContent = "";
      formSuccess.hidden = true;
      interestForm.hidden = false;
    });
  }

  // 5. Modals for Counselor, Partners, FAQ, and Legal Info
  function openModal(html) {
    if (!infoModal || !modalBody) return;
    modalBody.innerHTML = html;
    infoModal.hidden = false;
    infoModal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    if (!infoModal) return;
    infoModal.hidden = true;
    infoModal.setAttribute("aria-hidden", "true");
  }

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (infoModal) {
    infoModal.addEventListener("click", (e) => {
      if (e.target === infoModal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function showCounselorModal() {
    openModal(`
      <h3 id="modalTitle">Bercakap Dengan Kaunselor ppm.edu.my</h3>
      <p>Dapatkan semakan kelayakan SPM/STPM/Diploma serta panduan biasiswa &amp; PTPTN secara percuma.</p>
      <ul class="modal-list">
        <li><strong>Talian Khidmat Pelajar:</strong> +60 3-8888 1234 (Isnin – Sabtu, 9:00 pagi – 6:00 petang)</li>
        <li><strong>Emel Rasmi:</strong> info@ppm.edu.my</li>
        <li><strong>Pejabat Urusan:</strong> Kuala Lumpur, Malaysia</li>
      </ul>
      <div class="modal-cta-row">
        <a href="#daftar-minat" class="btn btn-gold btn-sm" id="modalGoForm">Isi Borang Permohonan</a>
        <a href="tel:+60388881234" class="btn btn-outline-navy btn-sm">Hubungi Sekarang</a>
      </div>
    `);

    const goFormBtn = document.getElementById("modalGoForm");
    if (goFormBtn) {
      goFormBtn.addEventListener("click", () => {
        closeModal();
        setTimeout(() => fullNameInput && fullNameInput.focus(), 300);
      });
    }
  }

  const openCounselorBtn = document.getElementById("openCounselorModalBtn");
  const footerCounselorBtn = document.getElementById("footerCounselorBtn");
  if (openCounselorBtn) openCounselorBtn.addEventListener("click", showCounselorModal);
  if (footerCounselorBtn) footerCounselorBtn.addEventListener("click", showCounselorModal);

  const openPartnersBtn = document.getElementById("openPartnersModalBtn");
  if (openPartnersBtn) {
    openPartnersBtn.addEventListener("click", () => {
      openModal(`
        <h3 id="modalTitle">Senarai Rakan IPTS ppm.edu.my</h3>
        <p>Semua institusi rakan kerjasama diiktiraf oleh Kementerian Pendidikan Tinggi (KPT) dan Agensi Kelayakan Malaysia (MQA).</p>
        <ul class="modal-list">
          <li><strong>UCSI University</strong> — Kuala Lumpur &amp; Sarawak</li>
          <li><strong>Multimedia University (MMU)</strong> — Cyberjaya &amp; Melaka</li>
          <li><strong>INTI International University &amp; Colleges</strong> — Nilai, Subang &amp; Pulau Pinang</li>
          <li><strong>SEGi University &amp; Colleges</strong> — Kota Damansara &amp; Subang Jaya</li>
          <li><strong>Taylor's College</strong> — Subang Jaya</li>
          <li><strong>Kolej &amp; Universiti Swasta Pilihan Lain</strong> — Lembah Klang, Johor &amp; Utara</li>
        </ul>
      `);
    });
  }

  const openFaqBtn = document.getElementById("openFaqModalBtn");
  if (openFaqBtn) {
    openFaqBtn.addEventListener("click", () => {
      openModal(`
        <h3 id="modalTitle">Soalan Lazim (FAQ)</h3>
        <ul class="modal-list">
          <li><strong>Adakah permohonan melalui ppm.edu.my dikenakan bayaran?</strong><br/>Tidak. Konsultasi dan semakan kelayakan adalah 100% percuma.</li>
          <li><strong>Adakah program IPTS layak memohon PTPTN &amp; biasiswa?</strong><br/>Ya, semua program berakreditasi MQA layak untuk permohonan PTPTN serta biasiswa institusi bagi pelajar yang layak.</li>
          <li><strong>Berapa lama keputusan semakan kelayakan?</strong><br/>Kaunselor kami akan menghubungi anda dalam tempoh 24 jam bekerja selepas borang dihantar.</li>
        </ul>
      `);
    });
  }

  document.querySelectorAll(".legal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const type = btn.dataset.legal;
      if (type === "privasi") {
        openModal(`
          <h3 id="modalTitle">Polisi Privasi — ppm.edu.my</h3>
          <p>Maklumat peribadi yang anda serahkan melalui borang pendaftaran hanya digunakan untuk tujuan semakan kelayakan pengajian, konsultasi pendidikan, dan pemprosesan permohonan IPTS pilihan anda selaras dengan Akta Perlindungan Data Peribadi (PDPA) 2010.</p>
        `);
      } else {
        openModal(`
          <h3 id="modalTitle">Terma &amp; Syarat — ppm.edu.my</h3>
          <p>Dengan menggunakan portal ppm.edu.my, pemohon mengesahkan bahawa semua maklumat yang diberikan adalah tepat bagi tujuan semakan syarat kemasukan ke institusi pengajian tinggi swasta (IPTS) rakan kerjasama.</p>
        `);
      }
    });
  });
});
