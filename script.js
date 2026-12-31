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

  const toggleAllProgramsBtn = document.getElementById("toggleAllProgramsBtn");
  const filterPillsWrap = document.getElementById("programFilterPills");
  const extraProgramCards = document.querySelectorAll(".extra-program");
  const allProgramCards = document.querySelectorAll(".program-card");

  const infoModal = document.getElementById("infoModal");
  const modalBody = document.getElementById("modalBody");
  const closeModalBtn = document.getElementById("closeModalBtn");

  // 1. Mobile navigation & dropdown toggles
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

  // 2. Program filtering & "Lihat Semua Program"
  let expandedPrograms = false;

  function applyProgramFilter(level) {
    if (!expandedPrograms) {
      expandedPrograms = true;
      extraProgramCards.forEach((card) => (card.hidden = false));
      if (filterPillsWrap) filterPillsWrap.hidden = false;
      if (toggleAllProgramsBtn) toggleAllProgramsBtn.innerHTML = 'Tutup Senarai Penuh <span>‹</span>';
    }

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.filter === level);
    });

    allProgramCards.forEach((card) => {
      if (level === "Semua" || card.dataset.level === level) {
        card.hidden = false;
      } else {
        card.hidden = true;
      }
    });
  }

  if (toggleAllProgramsBtn) {
    toggleAllProgramsBtn.addEventListener("click", () => {
      expandedPrograms = !expandedPrograms;
      if (expandedPrograms) {
        extraProgramCards.forEach((card) => (card.hidden = false));
        if (filterPillsWrap) filterPillsWrap.hidden = false;
        toggleAllProgramsBtn.innerHTML = 'Tutup Senarai Penuh <span>‹</span>';
      } else {
        extraProgramCards.forEach((card) => (card.hidden = true));
        allProgramCards.forEach((card) => {
          if (!card.classList.contains("extra-program")) card.hidden = false;
        });
        if (filterPillsWrap) filterPillsWrap.hidden = true;
        document.querySelectorAll(".filter-pill").forEach((p) => {
          p.classList.toggle("active", p.dataset.filter === "Semua");
        });
        toggleAllProgramsBtn.innerHTML = 'Lihat Semua Program <span>›</span>';
      }
    });
  }

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      applyProgramFilter(pill.dataset.filter || "Semua");
    });
  });

  document.querySelectorAll("[data-filter]").forEach((el) => {
    if (!el.classList.contains("filter-pill")) {
      el.addEventListener("click", () => {
        applyProgramFilter(el.dataset.filter || "Semua");
      });
    }
  });

  // 3. Program card "Mohon Sekarang" -> prefill form & scroll
  document.querySelectorAll(".apply-program-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".program-card");
      if (!card) return;

      const prog = card.dataset.program || "";
      const level = card.dataset.level || "";

      if (studyLevelSelect) {
        if (level === "Diploma") studyLevelSelect.value = "Diploma";
        else if (level === "Ijazah") studyLevelSelect.value = "Ijazah Sarjana Muda";
        else if (level === "Asasi") studyLevelSelect.value = "Asasi / Foundation";
      }

      if (programChoiceSelect && prog) {
        const match = Array.from(programChoiceSelect.options).find(
          (opt) => opt.value.toLowerCase() === prog.toLowerCase()
        );
        if (match) programChoiceSelect.value = match.value;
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
          <li><strong>University College TATI (UC TATI)</strong> — Teluk Kalong, Kemaman, Terengganu (<a href="uc-tati.html" style="color:#0a1f3f;font-weight:700;text-decoration:underline;">Lihat Info &amp; Program</a>)</li>
          <li><strong>Albukhary International University (AIU)</strong> — Alor Setar, Kedah Darul Aman (<a href="aiu.html" style="color:#0a1f3f;font-weight:700;text-decoration:underline;">Lihat Biasiswa &amp; Program</a>)</li>
          <li><strong>Kolej Bersepadu Nasional (NIC)</strong> — Program Diploma &amp; Wang Saku RM1,100/sem (<a href="nic.html" style="color:#0a1f3f;font-weight:700;text-decoration:underline;">Lihat Info &amp; Program</a>)</li>
          <li><strong>International College Imperia (ICI)</strong> — Subang Jaya, Selangor (<a href="ici.html" style="color:#0a1f3f;font-weight:700;text-decoration:underline;">Lihat 7 Program Diploma</a>)</li>
          <li><strong>UCSI College</strong> — Kuala Lumpur &amp; Sarawak</li>
          <li><strong>Multimedia University (MMU)</strong> — Cyberjaya &amp; Melaka</li>
          <li><strong>INTI International University &amp; Colleges</strong> — Nilai, Subang &amp; Pulau Pinang</li>
          <li><strong>Taylor's University</strong> — Subang Jaya</li>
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

  function escapeHtml(str) {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }
});
