// main.js
// 全ページ共通およびトップページ用JavaScript

document.addEventListener("DOMContentLoaded", () => {
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  // viewportタグの自動補完
  if (!$('meta[name="viewport"]')) {
    const vp = document.createElement("meta");
    vp.name = "viewport";
    vp.content = "width=device-width, initial-scale=1.0";
    document.head.appendChild(vp);
  }

  // =========================================================
  // 1. 共通ヘッダー・フッター自動出力
  // =========================================================
  const isSubpage = /[/\\]pages[/\\]/i.test(window.location.pathname);
  const rootPath = isSubpage ? "../" : "";

  const menuItemsData = [
    {
      label: "事業案内",
      href: `${rootPath}index.html#business`,
      children: [
        { label: "3拠点の紹介", href: `${rootPath}pages/office.html` },
        { label: "各部門", href: `${rootPath}pages/departments.html` },
        { label: "新宮運送の強み", href: `${rootPath}pages/strength.html` }
      ]
    },
    {
      label: "会社紹介",
      href: `${rootPath}index.html#company`,
      children: [
        { label: "社長メッセージ", href: `${rootPath}pages/message.html` },
        { label: "会社概要", href: `${rootPath}pages/company.html` },
        { label: "経営理念・配送品質", href: `${rootPath}pages/philosophy.html` },
        { label: "会社の歩み", href: `${rootPath}pages/history.html` }
      ]
    },
    {
      label: "当社の取り組み",
      href: `${rootPath}pages/initiatives.html`,
      children: [
        { label: "魚まき食堂（こども食堂）", href: `${rootPath}pages/initiatives.html#kodomo` },
        { label: "環境への配慮（EV車導入）", href: `${rootPath}pages/initiatives.html#ev` },
        { label: "地域防災（災害協定）", href: `${rootPath}pages/initiatives.html#disaster` },
        { label: "取り組み一覧を見る", href: `${rootPath}pages/initiatives.html` }
      ]
    },
    {
      label: "募集要項",
      href: `${rootPath}pages/recruit.html`,
      children: [
        { label: "採用情報", href: `${rootPath}pages/recruit.html` }
      ]
    },
    { label: "最新情報", href: `${rootPath}index.html#topics`, children: [] },
    {
      label: "お問い合わせ",
      href: `${rootPath}index.html#contact`,
      children: [
        { label: "お問い合わせフォーム", href: `${rootPath}pages/contact.html` },
        { label: "お電話・窓口案内", href: `${rootPath}index.html#contact` }
      ]
    }
  ];

  const desktopNavListHTML = menuItemsData
    .map((item) => {
      if (!item.children.length) return `<li><a href="${item.href}">${item.label}</a></li>`;
      const subLinks = item.children.map((sub) => `<li><a href="${sub.href}">${sub.label}</a></li>`).join("");
      return `
        <li class="has-dropdown">
          <a href="${item.href}">${item.label}</a>
          <div class="dropdown-menu">
            <div class="dropdown-title">${item.label}</div>
            <ul class="dropdown-grid">${subLinks}</ul>
          </div>
        </li>`;
    })
    .join("");

  const headerEl = $("header.header") || $("header");
  const footerEl = $("footer.footer") || $("footer");

  if (headerEl) {
    headerEl.innerHTML = `
      <div class="header-inner">
        <div class="logo">
          <a href="${rootPath}index.html">
            <img src="${rootPath}images/logo.png" alt="Shingu Transport 新宮運送株式会社 ロゴ">
            <span class="logo-text">新宮運送株式会社</span>
          </a>
        </div>
        <button type="button" class="sp-hamburger-btn" id="spHamburgerBtn" aria-label="メニューを開く" aria-expanded="false" aria-controls="spDrawerMenu">
          <span></span><span></span><span></span>
        </button>
        <nav id="globalNav"><ul class="nav-list">${desktopNavListHTML}</ul></nav>
      </div>`;

    let scrollTicking = false;
    const updateHeaderScrollState = () => {
      if (!document.body.classList.contains("is-fullpage-mode")) {
        headerEl.classList.toggle("is-scrolled", window.scrollY > 60);
        document.body.classList.toggle("is-scrolled", window.scrollY > window.innerHeight * 0.35);
      }
      scrollTicking = false;
    };
    updateHeaderScrollState();
    window.addEventListener("scroll", () => {
      if (!scrollTicking) {
        requestAnimationFrame(updateHeaderScrollState);
        scrollTicking = true;
      }
    }, { passive: true });
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <div class="container">
        <ul class="footer-links">
          <li><a href="${rootPath}index.html#business">事業案内</a></li>
          <li><a href="${rootPath}index.html#company">会社紹介</a></li>
          <li><a href="${rootPath}pages/initiatives.html">当社の取り組み</a></li>
          <li><a href="${rootPath}pages/recruit.html">募集要項</a></li>
          <li><a href="${rootPath}index.html#topics">最新情報</a></li>
          <li><a href="${rootPath}pages/contact.html">お問い合わせ</a></li>
          <li><a href="${rootPath}pages/privacy.html">プライバシーポリシー</a></li>
        </ul>
        <p>〒647-0053 和歌山県新宮市五新8番53号</p>
        <p>&copy; 2026 Shingu Unso Co.,Ltd. All Rights Reserved.</p>
      </div>`;
  }

  // =========================================================
  // 2. 亀イラストSVG（PCメガメニュー ＆ スマホドロワー）
  // =========================================================
  const turtlePosesSVG = `
    <svg viewBox="0 0 80 56" width="100%" height="100%">
      <path d="M 15 46 C 15 24, 65 24, 65 46 Z" fill="#FFCC00" stroke="#1E5631" stroke-width="2.4"/>
      <path d="M 19.5 46 C 19.5 27.5, 60.5 27.5, 60.5 46 Z" fill="#00873C"/>
      <path d="M 30 34 L 40 29.5 L 50 34 L 47 42.5 L 33 42.5 Z" fill="#00A84B" stroke="#9EE6B8" stroke-width="1.4"/>
      <line x1="40" y1="29.5" x2="40" y2="25" stroke="#9EE6B8" stroke-width="1.4"/>
      <line x1="30" y1="34" x2="22.5" y2="32" stroke="#9EE6B8" stroke-width="1.4"/>
      <line x1="50" y1="34" x2="57.5" y2="32" stroke="#9EE6B8" stroke-width="1.4"/>
      <g class="turtle-pose-down">
        <ellipse cx="40" cy="21.5" rx="12.5" ry="10.8" fill="#66C776" stroke="#1E5631" stroke-width="2.4"/>
        <circle cx="35.4" cy="20" r="2.2" fill="#1D2620"/><circle cx="44.6" cy="20" r="2.2" fill="#1D2620"/>
        <circle cx="36.1" cy="19.2" r="0.8" fill="#FFFFFF"/><circle cx="45.3" cy="19.2" r="0.8" fill="#FFFFFF"/>
        <ellipse cx="31.8" cy="23.2" rx="2.4" ry="1.4" fill="#FF9E9E" opacity="0.75"/>
        <ellipse cx="48.2" cy="23.2" rx="2.4" ry="1.4" fill="#FF9E9E" opacity="0.75"/>
        <path d="M 37.5 24.5 Q 40 26.8 42.5 24.5" fill="none" stroke="#1E5631" stroke-width="1.8" stroke-linecap="round"/>
        <ellipse cx="21" cy="45" rx="6.8" ry="4.5" transform="rotate(-24 21 45)" fill="#66C776" stroke="#1E5631" stroke-width="2.2"/>
        <ellipse cx="59" cy="45" rx="6.8" ry="4.5" transform="rotate(24 59 45)" fill="#66C776" stroke="#1E5631" stroke-width="2.2"/>
      </g>
      <g class="turtle-pose-up">
        <ellipse cx="40" cy="19.5" rx="12.5" ry="10.8" fill="#66C776" stroke="#1E5631" stroke-width="2.4"/>
        <circle cx="35.4" cy="18" r="2.2" fill="#1D2620"/><circle cx="44.6" cy="18" r="2.2" fill="#1D2620"/>
        <circle cx="36.1" cy="17.2" r="0.8" fill="#FFFFFF"/><circle cx="45.3" cy="17.2" r="0.8" fill="#FFFFFF"/>
        <ellipse cx="31.5" cy="21.4" rx="2.6" ry="1.6" fill="#FF8A8A" opacity="0.9"/>
        <ellipse cx="48.5" cy="21.4" rx="2.6" ry="1.6" fill="#FF8A8A" opacity="0.9"/>
        <path d="M 36.8 22.3 Q 40 25.8 43.2 22.3" fill="none" stroke="#1E5631" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="18" cy="24" rx="5.2" ry="7.8" transform="rotate(-26 18 24)" fill="#66C776" stroke="#1E5631" stroke-width="2.2"/>
        <ellipse cx="62" cy="24" rx="5.2" ry="7.8" transform="rotate(26 62 24)" fill="#66C776" stroke="#1E5631" stroke-width="2.2"/>
      </g>
    </svg>`;

  const existingDrawer = $("#spDrawerMenu");
  if (existingDrawer) existingDrawer.remove();

  const mobileDrawerListHTML = menuItemsData
    .map((item, idx) => {
      const subHTML = item.children.length
        ? `<ul class="sp-drawer-sub">${item.children.map((sub) => `<li><a href="${sub.href}">${sub.label}</a></li>`).join("")}</ul>`
        : "";
      return `
        <li class="sp-drawer-group">
          <a class="sp-drawer-parent" href="${item.href}">
            <span>${item.label}</span>
            <span class="sp-wave-turtle" style="--wave-order: ${idx};" aria-hidden="true">${turtlePosesSVG}</span>
          </a>
          ${subHTML}
        </li>`;
    })
    .join("");

  document.body.insertAdjacentHTML("beforeend", `<div class="sp-drawer-menu" id="spDrawerMenu" aria-hidden="true"><ul class="sp-drawer-list">${mobileDrawerListHTML}</ul></div>`);

  const spHamburgerBtn = $("#spHamburgerBtn");
  const spDrawerMenu = $("#spDrawerMenu");
  const setSpMenuState = (open) => {
    if (!spHamburgerBtn || !spDrawerMenu) return;
    spHamburgerBtn.classList.toggle("is-open", open);
    spDrawerMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("is-sp-menu-open", open);
    spHamburgerBtn.setAttribute("aria-expanded", String(open));
    spHamburgerBtn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    spDrawerMenu.setAttribute("aria-hidden", String(!open));
  };

  if (spHamburgerBtn && spDrawerMenu) {
    spHamburgerBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setSpMenuState(!spDrawerMenu.classList.contains("is-open"));
    });

    $$("a", spDrawerMenu).forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetUrl = new URL(link.href, window.location.href);
        const isSamePageHash = targetUrl.pathname === window.location.pathname && targetUrl.search === window.location.search && targetUrl.hash;
        setSpMenuState(false);
        if (isSamePageHash) {
          const targetEl = $(targetUrl.hash);
          if (targetEl) {
            e.preventDefault();
            targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
            history.replaceState(null, "", targetUrl.hash);
          }
        }
      });
    });
  }

  $$(".dropdown-grid li").forEach((li) => {
    li.insertAdjacentHTML("afterbegin", `<div class="dropdown-turtle-pop" aria-hidden="true">${turtlePosesSVG}</div>`);
    const popTurtleEl = $(".dropdown-turtle-pop", li);
    let switchTimer = null;
    let startDelayTimer = null;

    li.addEventListener("mouseenter", () => {
      clearTimeout(startDelayTimer);
      clearInterval(switchTimer);
      popTurtleEl.classList.remove("is-hands-up");
      startDelayTimer = setTimeout(() => {
        popTurtleEl.classList.add("is-hands-up");
        switchTimer = setInterval(() => popTurtleEl.classList.toggle("is-hands-up"), 420);
      }, 320);
    });
    li.addEventListener("mouseleave", () => {
      clearTimeout(startDelayTimer);
      clearInterval(switchTimer);
      popTurtleEl.classList.remove("is-hands-up");
    });
  });

  // =========================================================
  // 3. ヒーロースライダー ＆ 1文字ずつ出現 ＆ オープニング幕
  // =========================================================
  const slides = $$(".hero-slide");
  const tabs = $$(".hero-tab");
  let currentSlide = 0;
  let slideTimer = null;

  // ヒーローh1のテキストを1文字ずつ分割して時間差アニメーション用の番号を付与
  slides.forEach((slide) => {
    let charCount = 0;
    $$(".hero-line-inner", slide).forEach((line) => {
      const nodes = Array.from(line.childNodes);
      line.innerHTML = "";
      nodes.forEach((node) => {
        const isSpan = node.nodeType === Node.ELEMENT_NODE && node.tagName === "SPAN";
        const text = node.textContent || "";
        for (const ch of text) {
          const el = document.createElement("span");
          el.className = "hero-char";
          el.textContent = ch === " " ? "\u00A0" : ch;
          el.style.setProperty("--char-idx", charCount++);
          if (isSpan) {
            const colorWrap = document.createElement("span");
            colorWrap.appendChild(el);
            line.appendChild(colorWrap);
          } else {
            line.appendChild(el);
          }
        }
      });
    });
  });

  const activateHeroTab = (idx) => {
    if (!tabs[idx]) return;
    tabs[idx].classList.remove("active");
    void tabs[idx].offsetWidth;
    tabs[idx].classList.add("active");
  };

  const goToSlide = (index) => {
    if (!slides.length) return;
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === currentSlide) return;
    slides.forEach((s) => s.classList.remove("prev"));
    slides[currentSlide].classList.remove("active");
    slides[currentSlide].classList.add("prev");
    if (tabs[currentSlide]) tabs[currentSlide].classList.remove("active");
    currentSlide = nextIndex;
    slides[currentSlide].classList.add("active");
    activateHeroTab(currentSlide);
  };

  const startAutoSlide = () => {
    if (!slides.length) return;
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  };

  tabs.forEach((tab, idx) => tab.addEventListener("click", () => {
    goToSlide(idx);
    startAutoSlide();
  }));

  const createHankoStampHTML = (variantClass, filterId) => `
    <div class="curtain-stamp ${variantClass}" aria-hidden="true">
      <svg viewBox="0 0 100 100" width="100%" height="100%">
        <defs><filter id="${filterId}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.18" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.5" xChannelSelector="R" yChannelSelector="G"/></filter></defs>
        <g filter="url(#${filterId})">
          <rect x="6" y="6" width="88" height="88" rx="6" fill="rgba(198, 40, 40, 0.08)" stroke="#C62828" stroke-width="5.5"/>
          <rect x="13" y="13" width="74" height="74" rx="2" fill="none" stroke="#C62828" stroke-width="1.8"/>
          <text x="64" y="43" text-anchor="middle" fill="#C62828" font-family="'Noto Serif JP', 'Yu Mincho', 'Hiragino Mincho ProN', serif" font-weight="900" font-size="27">新</text>
          <text x="64" y="76" text-anchor="middle" fill="#C62828" font-family="'Noto Serif JP', 'Yu Mincho', 'Hiragino Mincho ProN', serif" font-weight="900" font-size="27">宮</text>
          <text x="36" y="43" text-anchor="middle" fill="#C62828" font-family="'Noto Serif JP', 'Yu Mincho', 'Hiragino Mincho ProN', serif" font-weight="900" font-size="27">運</text>
          <text x="36" y="76" text-anchor="middle" fill="#C62828" font-family="'Noto Serif JP', 'Yu Mincho', 'Hiragino Mincho ProN', serif" font-weight="900" font-size="27">送</text>
        </g>
      </svg>
    </div>`;

  const openingCurtain = $("#openingCurtain");
  const pageCurtain = $("#pageCurtain");

  if (openingCurtain) {
    const companyEl = $(".opening-company", openingCurtain);
    if (companyEl) companyEl.insertAdjacentHTML("beforeend", createHankoStampHTML("opening-stamp", "openingHankoRough"));
    setTimeout(() => {
      openingCurtain.classList.add("is-hidden");
      document.body.classList.add("is-loaded");
      activateHeroTab(0);
      startAutoSlide();
    }, 2300);
  } else if (pageCurtain) {
    const pageJaEl = $(".page-curtain-ja", pageCurtain);
    if (pageJaEl) pageJaEl.insertAdjacentHTML("beforeend", createHankoStampHTML("page-stamp", "pageHankoRough"));
    setTimeout(() => {
      pageCurtain.classList.add("is-hidden");
      document.body.classList.add("is-loaded");
    }, 950);
  } else {
    document.body.classList.add("is-loaded");
  }

  // =========================================================
  // 4. スクロール出現 ＆ ポスター拡大モーダル ＆ 画像フォールバック
  // =========================================================
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      let batchIdx = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        if (entry.target.classList.contains("item-reveal")) {
          entry.target.style.transitionDelay = `${Math.min(batchIdx++ * 0.06, 0.36)}s`;
        }
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );
  $$(".reveal-up, .img-curtain, .section-title, .item-reveal").forEach((el) => revealObserver.observe(el));
  $$(".company-table tr.row-reveal").forEach((row, idx) => {
    row.style.transitionDelay = `${Math.min(idx * 0.08, 0.55)}s`;
    revealObserver.observe(row);
  });

  const openBtn = $("#posterOpenBtn");
  const modal = $("#posterModal");
  const modalImg = $("#posterModalImg");
  if (openBtn && modal && modalImg) {
    openBtn.addEventListener("click", () => {
      const thumb = $("img", openBtn);
      if (thumb) modalImg.src = thumb.src;
      modal.classList.add("open");
    });
    modal.addEventListener("click", () => modal.classList.remove("open"));
  }

  $$(".auto-fallback-img").forEach((img) => {
    img.addEventListener("error", function () {
      const list = (this.dataset.fallbacks || "").split(",");
      const index = parseInt(this.dataset.attempt || "0", 10);
      if (index < list.length && list[index].trim()) {
        this.dataset.attempt = index + 1;
        this.src = list[index].trim();
      }
    });
  });

  // =========================================================
  // 5. お問い合わせフォーム制御（エックスサーバー mail.php 送信対応）
  // =========================================================
  const contactForm = $("#contactForm");
  if (contactForm) {
    const escapeMap = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    const escapeHtml = (str) => str.replace(/[&<>"']/g, (m) => escapeMap[m]);

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const userName = $("#userName");
      const userEmail = $("#userEmail");
      const userMessage = $("#userMessage");
      const privacyAgree = $("#privacyAgree");

      const checks = [
        [userName, $("#errUserName"), Boolean(userName.value.trim())],
        [userEmail, $("#errUserEmail"), /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userEmail.value.trim())],
        [userMessage, $("#errUserMessage"), Boolean(userMessage.value.trim())],
        [null, $("#errPrivacyAgree"), privacyAgree.checked]
      ];

      let isValid = true;
      checks.forEach(([input, errEl, ok]) => {
        if (input) input.classList.toggle("is-invalid", !ok);
        if (errEl) errEl.classList.toggle("is-shown", !ok);
        if (!ok) isValid = false;
      });
      if (!isValid) return;

      // 二重送信防止のためボタンを無効化
      const submitBtn = $(".btn-submit", contactForm);
      const originalBtnText = submitBtn ? submitBtn.textContent : "送信する";
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "送信中...";
      }

      // mail.php へデータ送信
      const formData = new FormData(contactForm);
      fetch("../mail.php", {
        method: "POST",
        body: formData
      })
        .then((res) => res.json().then((data) => ({ ok: res.ok, data })))
        .then(({ ok, data }) => {
          if (!ok || data.status !== "success") {
            throw new Error(data.message || "送信に失敗しました。");
          }
          $("#summaryBox").innerHTML = `<dl>
            <dt>お名前</dt><dd>${escapeHtml(userName.value.trim())}（${escapeHtml($("#userKana").value.trim() || "（未入力）")}）</dd>
            <dt>貴社名・団体名</dt><dd>${escapeHtml($("#companyName").value.trim() || "（未入力）")}</dd>
            <dt>メールアドレス</dt><dd>${escapeHtml(userEmail.value.trim())}</dd>
            <dt>お電話番号</dt><dd>${escapeHtml($("#userTel").value.trim() || "（未入力）")}</dd>
            <dt>お問い合わせ内容</dt><dd>${escapeHtml(userMessage.value.trim())}</dd>
          </dl>`;
          contactForm.style.display = "none";
          $("#formSuccess").classList.add("is-active");
          $("#contactFormCard").scrollIntoView({ behavior: "smooth", block: "start" });
        })
        .catch(() => {
          alert("送信に失敗しました。お手数ですが、時間をおいて再度お試しいただくか、お電話にてお問い合わせください。");
        })
        .finally(() => {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
        });
    });

    const btnResetForm = $("#btnResetForm");
    if (btnResetForm) {
      btnResetForm.addEventListener("click", () => {
        contactForm.reset();
        contactForm.style.display = "block";
        $("#formSuccess").classList.remove("is-active");
      });
    }
  }

  // =========================================================
  // 6. ページ送りカルーセル制御
  // =========================================================
  $$("[data-carousel]").forEach((carousel) => {
    const track = $(".showcase-track", carousel);
    const slideItems = $$(".showcase-slide", carousel);
    if (!track || !slideItems.length) return;

    const dotsWrap = $(".showcase-dots", carousel);
    const currentNumEl = $(".showcase-counter .current", carousel);
    const totalNumEl = $(".showcase-counter .total", carousel);
    const total = slideItems.length;
    const pad = (n) => String(n).padStart(2, "0");
    let activeIndex = 0;

    if (totalNumEl) totalNumEl.textContent = pad(total);
    let dotButtons = [];
    if (dotsWrap) {
      dotsWrap.innerHTML = slideItems
        .map((_, idx) => `<button type="button" class="showcase-dot${idx === 0 ? " is-active" : ""}" aria-label="${idx + 1}件目を表示"></button>`)
        .join("");
      dotButtons = $$(".showcase-dot", dotsWrap);
      dotButtons.forEach((dot, idx) => dot.addEventListener("click", () => updateCarousel(idx)));
    }

    const updateCarousel = (nextIdx) => {
      activeIndex = (nextIdx + total) % total;
      track.style.transform = `translateX(-${activeIndex * 100}%)`;
      slideItems.forEach((s, i) => s.classList.toggle("is-active", i === activeIndex));
      dotButtons.forEach((d, i) => d.classList.toggle("is-active", i === activeIndex));
      if (currentNumEl) currentNumEl.textContent = pad(activeIndex + 1);
    };

    const prevBtn = $(".showcase-arrow.prev", carousel);
    const nextBtn = $(".showcase-arrow.next", carousel);
    if (prevBtn) prevBtn.addEventListener("click", () => updateCarousel(activeIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => updateCarousel(activeIndex + 1));

    let startX = 0;
    let startY = 0;
    const viewport = $(".showcase-viewport", carousel) || track;
    viewport.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }, { passive: true });
    viewport.addEventListener("touchend", (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) updateCarousel(activeIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });

    updateCarousel(0);
  });

  // =========================================================
  // 7. 背景の緑文字を円環SVGへ自動変換（下層ページ用）
  // =========================================================
  $$(".bg-typography-wrapper").forEach((wrapper, idx) => {
    if ($(".bg-typography-ring", wrapper)) return;
    const textEl = $(".bg-typography", wrapper);
    const rawText = textEl ? textEl.textContent.trim() : "";
    if (!rawText) return;

    wrapper.style.transform = "";
    if (idx % 2 === 1) wrapper.classList.add("reverse");

    const unit = `${rawText} • `;
    const fullText = unit.repeat(Math.max(2, Math.round(38 / unit.length)));
    const fontSize = Math.max(68, Math.min(90, Math.round(2513 / (fullText.length * 0.72))));
    const pathId = `auto-bg-ring-${idx}`;

    wrapper.innerHTML = `
      <svg class="bg-typography-ring" viewBox="0 0 1000 1000" aria-hidden="true">
        <path id="${pathId}" d="M 500,500 m -400,0 a 400,400 0 1,1 800,0 a 400,400 0 1,1 -800,0" fill="none"></path>
        <text font-size="${fontSize}" textLength="2513" lengthAdjust="spacing"><textPath href="#${pathId}">${fullText}</textPath></text>
      </svg>`;
  });

  // =========================================================
  // 8. トップページ専用：フルページ制御 ＆ 共通リサイズ統合
  // =========================================================
  const isTopPage = !isSubpage && (/(?:^|[/\\])(?:index\.html)?$/i.test(window.location.pathname) || openingCurtain !== null);
  const hero = $(".hero");
  let updateFullpageMode = null;

  if (hero && isTopPage) {
    const sections = $$("body > section.section");
    const contactSection = $("#contact");
    if (contactSection && footerEl) contactSection.appendChild(footerEl);

    const panels = [hero, ...sections];
    let currentIndex = 0;
    let isAnimating = false;

    sections.forEach((sec) => {
      $$(".business-image-box, .showcase-media, .poster-img-wrap", sec).forEach((el) => el.classList.add("fp-anim-media"));
      $$(".business-content h3, .business-content p, .showcase-body, .recruit-lead, .recruit-single-card, .poster-badge, .poster-box h3, .poster-zoom-hint, .poster-note-box, .news-box, .contact-section > .container > p, .contact-tel, .contact-btns", sec)
        .forEach((el, i) => {
          el.classList.add("fp-anim-text");
          el.style.setProperty("--text-idx", Math.min(i, 5));
        });
      $$(".center-action", sec).forEach((el) => el.classList.add("fp-anim-action"));
    });

    const goToPanel = (nextIndex) => {
      if (nextIndex < 0 || nextIndex >= panels.length || nextIndex === currentIndex || isAnimating) return;

      isAnimating = true;
      const isForward = nextIndex > currentIndex;
      const prevPanel = panels[currentIndex];
      const nextPanel = panels[nextIndex];

      document.body.classList.toggle("is-dir-next", isForward);
      document.body.classList.toggle("is-dir-prev", !isForward);

      panels.forEach((p) => {
        if (p !== prevPanel && p !== nextPanel) p.classList.remove("is-active", "is-leave");
      });

      nextPanel.classList.remove("is-active", "is-leave");
      void nextPanel.offsetWidth;

      prevPanel.classList.remove("is-active");
      prevPanel.classList.add("is-leave");
      nextPanel.classList.add("is-active");

      $$(".reveal-up, .img-curtain, .section-title, .item-reveal", nextPanel).forEach((el) => el.classList.add("is-visible"));
      if (headerEl) headerEl.classList.toggle("is-scrolled", nextIndex !== 0);
      document.body.classList.toggle("is-scrolled", nextIndex !== 0);

      currentIndex = nextIndex;
      setTimeout(() => {
        prevPanel.classList.remove("is-leave");
        isAnimating = false;
      }, 620);
    };

    updateFullpageMode = () => {
      const isPC = window.innerWidth >= 769;
      document.body.classList.toggle("is-fullpage-mode", isPC);
      if (isPC) {
        panels.forEach((p, i) => {
          p.classList.add("fp-panel");
          p.classList.toggle("is-active", i === currentIndex);
        });
      } else {
        document.body.classList.remove("is-dir-next", "is-dir-prev");
        panels.forEach((p) => p.classList.remove("fp-panel", "is-active", "is-leave"));
      }
    };

    updateFullpageMode();

    window.addEventListener("wheel", (e) => {
      if (!document.body.classList.contains("is-fullpage-mode") || $(".poster-modal.open")) return;
      e.preventDefault();
      if (!isAnimating && Math.abs(e.deltaY) >= 6) goToPanel(currentIndex + (e.deltaY > 0 ? 1 : -1));
    }, { passive: false });

    window.addEventListener("keydown", (e) => {
      if (!document.body.classList.contains("is-fullpage-mode")) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goToPanel(currentIndex + 1); }
      else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); goToPanel(currentIndex - 1); }
    });

    $$("a[href]").forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        if (!document.body.classList.contains("is-fullpage-mode")) return;
        const targetUrl = new URL(anchor.href, window.location.href);
        if (targetUrl.pathname !== window.location.pathname || targetUrl.search !== window.location.search) return;

        if (!targetUrl.hash) {
          e.preventDefault();
          goToPanel(0);
          return;
        }
        const targetEl = $(targetUrl.hash);
        const targetIdx = targetEl ? panels.findIndex((p) => p === targetEl || p.contains(targetEl)) : -1;
        if (targetIdx !== -1) {
          e.preventDefault();
          goToPanel(targetIdx);
        }
      });
    });
  }

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && spDrawerMenu?.classList.contains("is-open")) {
      setSpMenuState(false);
    }
    if (updateFullpageMode) updateFullpageMode();
  }, { passive: true });

});