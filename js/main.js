(() => {
  "use strict";

  const WEDDING_DATE = "2027-07-27";

  const TRANSLATIONS = {
    en: {
      "ui.muted": "Unmute",
      "ui.unmuted": "Mute",
      "intro.tap": "Tap to open",
      "intro.loading": "Loading…",
      "intro.envelopeAlt": "Invitation envelope with wax seal",
      "hero.kicker": "The Wedding of",
      "welcome.title1": "Join Us To Celebrate\nOur Wedding",
      "welcome.p1": "We are so excited to celebrate this\nspecial day with you.",
      "welcome.time": "7:00 PM",
      "details.title": "Time & Location",
      "details.openMaps": "Open in Google Maps",
      "countdown.title": "Countdown",
      "countdown.subtitle": "Until 27 July 2027",
      "countdown.days": "Days",
      "countdown.hours": "Hours",
      "countdown.minutes": "Minutes",
      "countdown.seconds": "Seconds",
      "dress.title": "Dress Code",
      "dress.subtitle": "Formal Black-Tie",
      "dress.formal.desc":
        "In the spirit of a candlelit evening at the château, we invite you to dress in your most refined black-tie attire. Gentlemen in tuxedos or dark formal suits; ladies in floor-length gowns or elegant cocktail dresses.",
      "dress.note.desc":
        "Embrace soft romantic tones — champagne, blush, dusty blue, sage, plum and midnight — and step lightly on grass and gravel with heels that can dance until dawn. Please reserve ivory and off-white for the bride.",
      "faq.title": "FAQ",
      "faq.1.q": "When should I RSVP by?",
      "faq.1.a": "Please RSVP by 28 August 2026.",
      "faq.2.q": "When should I arrive?",
      "faq.2.a": "Please arrive at 7:00 PM.",
      "faq.3.q": "Are kids welcome?",
      "faq.3.a": "While we love your little ones, our wedding is an adults-only celebration.",
      "gifts.title": "Gifts",
      "gifts.intro":
        "Your presence is the best gift — having you by our side on this special day is truly all we need. However, if you wish to give a gift, please see the details below:",
      "gifts.reveal": "Reveal bank details",
      "gifts.hide": "Hide bank details",
      "gifts.bankTransfer": "Bank Transfer",
      "gifts.bankLabel": "Bank",
      "gifts.addressLabel": "Address",
      "gifts.holdersLabel": "Account Holders",
      "rsvp.title": "RSVP",
      "rsvp.deadline.before": "Please respond by ",
      "rsvp.deadline.date": "28 August 2026",
      "rsvp.deadline.after": ".",
      "rsvp.attend": "Will you attend? *",
      "rsvp.yes": "Yes, I'll be there",
      "rsvp.no": "Sorry, I can't make it",
      "rsvp.fullName": "Full name *",
      "rsvp.fullNamePh": "Your full name",
      "rsvp.emailLabel": "Email",
      "rsvp.allergiesLabel": "Allergies or dietary requirements",
      "rsvp.allergiesPh": "e.g. vegetarian, gluten-free, nut allergy",
      "rsvp.messageLabel": "A message for the couple",
      "rsvp.messagePh": "Share a wish, a memory, or a note…",
      "rsvp.send": "Send RSVP",
      "rsvp.sending": "Sending...",
      "rsvp.err.nameTitle": "Name required",
      "rsvp.err.nameDesc": "Please enter your full name.",
      "rsvp.err.emailTitle": "Invalid email",
      "rsvp.err.emailDesc": "Please enter a valid email address.",
      "conf.yes.title": "Thank you for confirming",
      "conf.yes.p1": "We're so happy you'll be joining us.",
      "conf.yes.p3": "We look forward to seeing you on July 27th at Château de la Couronne, Nouvelle-Aquitaine.",
      "conf.no.title": "Thank you for letting us know",
      "conf.no.body": "We're sorry you can't join us. You'll be in our thoughts on this very special day.",
      "conf.signature": "— Lucia & Matteo",
      "conf.addCal": "Add to Calendar",
      "conf.cancelNote": "If you can no longer attend, please let us know before 28 August.",
    },
    es: {
      "ui.muted": "Activar sonido",
      "ui.unmuted": "Silenciar",
      "intro.tap": "Toca para abrir",
      "intro.loading": "Cargando…",
      "intro.envelopeAlt": "Sobre de invitación con sello de cera",
      "hero.kicker": "La boda de",
      "welcome.title1": "Acompáñanos a celebrar\nnuestra boda",
      "welcome.p1": "Nos hace muchísima ilusión celebrar\neste día tan especial contigo.",
      "welcome.time": "19:00",
      "details.title": "Hora y lugar",
      "details.openMaps": "Abrir en Google Maps",
      "countdown.title": "Cuenta atrás",
      "countdown.subtitle": "Hasta el 27 de julio de 2027",
      "countdown.days": "Días",
      "countdown.hours": "Horas",
      "countdown.minutes": "Minutos",
      "countdown.seconds": "Segundos",
      "dress.title": "Código de vestimenta",
      "dress.subtitle": "Etiqueta rigurosa · Black-Tie",
      "dress.formal.desc":
        "En el espíritu de una velada a la luz de las velas en el château, os invitamos a vestir vuestra etiqueta más refinada. Caballeros en esmoquin o traje oscuro formal; damas en vestido largo o cóctel elegante.",
      "dress.note.desc":
        "Elegid tonos románticos y suaves — champán, empolvado, azul polvoriento, salvia, ciruela y medianoche — y calzado cómodo para el césped y la gravilla, que os permita bailar hasta el amanecer. Por favor, reservad el marfil y el blanco roto para la novia.",
      "faq.title": "Preguntas frecuentes",
      "faq.1.q": "¿Cuándo debo confirmar mi asistencia?",
      "faq.1.a": "Por favor, confirma antes del 28 de agosto de 2026.",
      "faq.2.q": "¿A qué hora debo llegar?",
      "faq.2.a": "Por favor, llega a las 19:00.",
      "faq.3.q": "¿Los niños son bienvenidos?",
      "faq.3.a": "Con todo el cariño a vuestros pequeños, esta celebración es solo para adultos.",
      "gifts.title": "Regalos",
      "gifts.intro":
        "Vuestra presencia es el mejor regalo — tenerte a nuestro lado en este día es más que suficiente. Si aun así deseas hacernos un regalo, aquí tienes los datos:",
      "gifts.reveal": "Ver datos bancarios",
      "gifts.hide": "Ocultar datos bancarios",
      "gifts.bankTransfer": "Transferencia bancaria",
      "gifts.bankLabel": "Banco",
      "gifts.addressLabel": "Dirección",
      "gifts.holdersLabel": "Titulares",
      "rsvp.title": "Confirmación",
      "rsvp.deadline.before": "Por favor, responde antes del ",
      "rsvp.deadline.date": "28 de agosto de 2026",
      "rsvp.deadline.after": ".",
      "rsvp.attend": "¿Vas a asistir? *",
      "rsvp.yes": "Sí, allí estaré",
      "rsvp.no": "Lo siento, no podré ir",
      "rsvp.fullName": "Nombre completo *",
      "rsvp.fullNamePh": "Tu nombre completo",
      "rsvp.emailLabel": "Correo electrónico",
      "rsvp.allergiesLabel": "Alergias o requisitos dietéticos",
      "rsvp.allergiesPh": "p. ej., vegetariano, sin gluten, alergia a frutos secos",
      "rsvp.messageLabel": "Un mensaje para los novios",
      "rsvp.messagePh": "Comparte un deseo, un recuerdo o una nota…",
      "rsvp.send": "Enviar confirmación",
      "rsvp.sending": "Enviando…",
      "rsvp.err.nameTitle": "Nombre obligatorio",
      "rsvp.err.nameDesc": "Por favor, introduce tu nombre completo.",
      "rsvp.err.emailTitle": "Correo no válido",
      "rsvp.err.emailDesc": "Por favor, introduce un correo electrónico válido.",
      "conf.yes.title": "Gracias por confirmar",
      "conf.yes.p1": "Nos hace muchísima ilusión que vayas a acompañarnos.",
      "conf.yes.p3": "Te esperamos el 27 de julio en el Château de la Couronne, Nouvelle-Aquitaine.",
      "conf.no.title": "Gracias por avisarnos",
      "conf.no.body": "Sentimos que no puedas acompañarnos. Estarás en nuestros pensamientos en este día tan especial.",
      "conf.signature": "— Lucia y Matteo",
      "conf.addCal": "Añadir al calendario",
      "conf.cancelNote": "Si al final no puedes asistir, avísanos antes del 28 de agosto.",
    },
  };

  let currentLang = (() => {
    try {
      const saved = localStorage.getItem("lang");
      return saved === "es" || saved === "en" ? saved : "en";
    } catch {
      return "en";
    }
  })();

  let isMuted = false;
  let giftsOpen = false;

  const t = (key) => (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;

  function formatHeroDate(isoDate, lang) {
    const [y, m, d] = isoDate.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(dt);
  }

  function formatFooterDate(isoDate, lang) {
    const [y, m, d] = isoDate.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d));
    return new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(dt);
  }

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";
    try {
      localStorage.setItem("lang", lang);
    } catch {}

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    const heroDateEl = document.getElementById("hero-date");
    if (heroDateEl) heroDateEl.textContent = formatHeroDate(WEDDING_DATE, lang);

    const footerDateEl = document.getElementById("footer-date");
    if (footerDateEl) footerDateEl.textContent = formatFooterDate(WEDDING_DATE, lang);

    const giftsLabel = document.getElementById("gifts-toggle-label");
    if (giftsLabel) giftsLabel.textContent = t(giftsOpen ? "gifts.hide" : "gifts.reveal");

    const musicBtn = document.getElementById("music-toggle");
    if (musicBtn) musicBtn.setAttribute("aria-label", t(isMuted ? "ui.muted" : "ui.unmuted"));

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function showToast(title, description, destructive = false) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast${destructive ? " toast--destructive" : ""}`;
    toast.innerHTML = `<div class="toast-title"></div><div class="toast-desc"></div>`;
    toast.querySelector(".toast-title").textContent = title;
    toast.querySelector(".toast-desc").textContent = description;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.3s ease";
      setTimeout(() => toast.remove(), 320);
    }, 3800);
  }

  /* ==========================================================================
     Intro Envelope & Audio
     ========================================================================== */
  function initAudioAndIntro() {
    const audio = document.getElementById("bg-music");
    const musicBtn = document.getElementById("music-toggle");
    const iconOn = document.getElementById("icon-volume-on");
    const iconOff = document.getElementById("icon-volume-off");
    const introOverlay = document.getElementById("intro-overlay");
    const introVideo = document.getElementById("intro-video");
    const introPrompt = document.getElementById("intro-prompt");
    const langSwitcher = document.getElementById("lang-switcher");
    const mainEl = document.getElementById("invitation-main");
    const heroArch = document.getElementById("hero-arch");

    if (audio) audio.volume = 0.6;

    const updateAudioUI = () => {
      if (iconOn) iconOn.hidden = isMuted;
      if (iconOff) iconOff.hidden = !isMuted;
      if (musicBtn) {
        musicBtn.setAttribute("aria-pressed", String(isMuted));
        musicBtn.setAttribute("aria-label", t(isMuted ? "ui.muted" : "ui.unmuted"));
      }
    };

    if (musicBtn && audio) {
      musicBtn.addEventListener("click", () => {
        isMuted = !isMuted;
        audio.muted = isMuted;
        if (!isMuted && audio.paused) {
          audio.play().catch(() => {});
        }
        updateAudioUI();
      });
    }

    let state = "idle";
    let revealDone = false;

    const finishIntro = () => {
      if (revealDone) return;
      revealDone = true;
      state = "fading";
      if (introOverlay) introOverlay.classList.add("is-fading");
      if (mainEl) mainEl.hidden = false;
      if (langSwitcher) langSwitcher.hidden = false;

      initHeroVideo();
      initScrollReveal();
      initAutoScroll();

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (heroArch) heroArch.classList.add("is-entered");
        });
      });

      setTimeout(() => {
        if (introOverlay) introOverlay.hidden = true;
      }, 1250);
    };

    const openEnvelope = () => {
      if (state !== "idle") return;
      state = "loading";

      if (audio) {
        audio.muted = isMuted;
        audio.play().catch(() => {});
      }

      if (introPrompt) {
        introPrompt.classList.remove("is-pulsing");
        introPrompt.textContent = t("intro.loading");
      }

      if (!introVideo) {
        finishIntro();
        return;
      }

      const fallbackTimer = setTimeout(() => {
        if (state === "loading") finishIntro();
      }, 2500);

      introVideo.addEventListener(
        "playing",
        () => {
          clearTimeout(fallbackTimer);
          state = "playing";
          if (introOverlay) introOverlay.classList.add("is-playing");
          if (introPrompt) introPrompt.hidden = true;
        },
        { once: true }
      );

      introVideo.addEventListener(
        "ended",
        () => {
          clearTimeout(fallbackTimer);
          finishIntro();
        },
        { once: true }
      );

      introVideo.addEventListener(
        "error",
        () => {
          clearTimeout(fallbackTimer);
          finishIntro();
        },
        { once: true }
      );

      introVideo.play().catch(() => {
        clearTimeout(fallbackTimer);
        finishIntro();
      });
    };

    if (introOverlay) {
      introOverlay.addEventListener("click", openEnvelope);
      introOverlay.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openEnvelope();
        }
      });
    }
  }

  function initAutoScroll() {
    const root = document.documentElement;
    const originalScrollBehavior = root.style.scrollBehavior;
    const speed = 60;
    let previousFrameTime = null;
    root.style.scrollBehavior = "auto";

    const scrollFrame = (time) => {
      if (previousFrameTime === null) previousFrameTime = time;
      const elapsed = Math.min(time - previousFrameTime, 100);
      previousFrameTime = time;

      const maxScroll = root.scrollHeight - window.innerHeight;
      const nextScroll = Math.min(window.scrollY + (speed * elapsed) / 1000, maxScroll);
      window.scrollTo(0, nextScroll);

      if (nextScroll < maxScroll) {
        requestAnimationFrame(scrollFrame);
      } else {
        root.style.scrollBehavior = originalScrollBehavior;
      }
    };

    requestAnimationFrame(scrollFrame);
  }

  /* ==========================================================================
     Hero Video Playback
     ========================================================================== */
  function initHeroVideo() {
    const video = document.getElementById("hero-video");
    const poster = document.getElementById("hero-poster");
    if (!video) return;

    const tryPlay = () => {
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.controls = false;
      video.removeAttribute("controls");
      video.play().catch(() => {});
    };

    const showVideo = () => {
      video.classList.add("is-visible");
      if (poster) poster.classList.add("is-hidden");
    };

    video.addEventListener("playing", showVideo);
    video.addEventListener("canplay", tryPlay);
    video.addEventListener("loadeddata", tryPlay);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) tryPlay();
    });

    tryPlay();
    setTimeout(tryPlay, 350);
  }

  /* ==========================================================================
     Ambient Particles (Stars, Sparkles, Fireflies, Petals, Shooting Stars, Trail)
     ========================================================================== */
  function initParticles() {
    const starImages = Array.from({ length: 10 }, (_, i) => `assets/images/star-${35 + i}.webp`);

    // 1. Side decorative stars (45 left, 45 right)
    const starsLeft = document.getElementById("stars-left");
    const starsRight = document.getElementById("stars-right");
    if (starsLeft && starsRight) {
      const half = 45;
      const makeStar = (side, idx) => {
        const baseTop = (idx / half) * 100;
        const top = Math.max(0, Math.min(100, baseTop + (Math.random() - 0.5)));
        const inset = 30 + Math.random() * 35;
        const size = 10 + Math.random() * 16;
        const delay = Math.random() * 5;
        const twinkle = Math.random() < 0.55;
        const duration = twinkle ? 3.5 + Math.random() * 3 : 2.6 + Math.random() * 2.2;
        const opacity = 0.35 + Math.random() * 0.4;
        const rotate = Math.random() * 360;

        const wrap = document.createElement("div");
        wrap.className = "star-wrap";
        wrap.style.top = `${top}%`;
        wrap.style[side] = `${inset}%`;
        wrap.style.transform = side === "left" ? "translateX(-50%)" : "translateX(50%)";
        wrap.style.width = `${size}px`;

        const img = document.createElement("img");
        img.src = starImages[idx % starImages.length];
        img.alt = "";
        img.loading = "lazy";
        img.className = `star-img ${twinkle ? "animate-star-twinkle" : "animate-star-beat"}`;
        img.style.setProperty("--star-op", opacity.toFixed(2));
        img.style.opacity = opacity;
        img.style.animationDelay = `${delay}s`;
        img.style.animationDuration = `${duration}s`;
        img.style.rotate = `${rotate}deg`;

        wrap.appendChild(img);
        return wrap;
      };

      const fragL = document.createDocumentFragment();
      const fragR = document.createDocumentFragment();
      for (let i = 0; i < half; i++) {
        fragL.appendChild(makeStar("left", i));
        fragR.appendChild(makeStar("right", i));
      }
      starsLeft.appendChild(fragL);
      starsRight.appendChild(fragR);
    }

    // 2. Sparkles (70)
    const sparklesEl = document.getElementById("layer-sparkles");
    if (sparklesEl) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 70; i++) {
        const r = Math.random();
        const hue = r < 0.55 ? "var(--gold)" : r < 0.85 ? "var(--candlelight)" : "var(--blush)";
        const size = 2 + Math.random() * 4;
        const sp = document.createElement("span");
        sp.className = Math.random() < 0.35 ? "animate-sparkle-burst" : "animate-sparkle-drift";
        sp.style.cssText = `
          position:absolute;
          top:${Math.random() * 100}%;
          left:${Math.random() * 100}%;
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:radial-gradient(circle, hsl(${hue}) 0%, hsl(${hue}) 30%, transparent 70%);
          box-shadow:0 0 ${size * 3}px hsl(${hue}), 0 0 ${size * 6}px hsl(var(--candlelight) / 0.5);
          animation-delay:${Math.random() * 9}s;
          animation-duration:${7 + Math.random() * 8}s;
          opacity:0;
        `;
        frag.appendChild(sp);
      }
      sparklesEl.appendChild(frag);
    }

    // 3. Fireflies (22)
    const firefliesEl = document.getElementById("layer-fireflies");
    if (firefliesEl) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 22; i++) {
        const r = Math.random();
        const hue = r < 0.6 ? "var(--gold)" : r < 0.9 ? "var(--candlelight)" : "var(--blush)";
        const size = 3 + Math.random() * 4;
        const delay = Math.random() * 8;

        const outer = document.createElement("span");
        outer.className = "animate-firefly-drift";
        outer.style.cssText = `
          position:absolute;
          top:${Math.random() * 100}%;
          left:${Math.random() * 100}%;
          animation-duration:${9 + Math.random() * 10}s;
          animation-delay:-${delay}s;
        `;
        const inner = document.createElement("span");
        inner.className = "animate-firefly-pulse";
        inner.style.cssText = `
          display:block;
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:radial-gradient(circle, hsl(${hue}) 0%, hsl(${hue}) 30%, transparent 70%);
          box-shadow:0 0 ${size * 4}px hsl(${hue}), 0 0 ${size * 9}px hsl(var(--candlelight) / 0.6);
          animation-duration:${2 + Math.random() * 3}s;
          animation-delay:-${delay * 0.5}s;
        `;
        outer.appendChild(inner);
        frag.appendChild(outer);
      }
      firefliesEl.appendChild(frag);
    }

    // 4. Falling SVG Petals (10)
    const petalsEl = document.getElementById("layer-petals");
    if (petalsEl) {
      const frag = document.createDocumentFragment();
      for (let i = 0; i < 10; i++) {
        const r = Math.random();
        const hue = r < 0.5 ? "var(--blush)" : r < 0.85 ? "var(--dusty-rose)" : "var(--champagne)";
        const size = 7 + Math.random() * 10;
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("viewBox", "0 0 20 20");
        svg.setAttribute("class", "animate-petal-fall");
        svg.style.cssText = `
          position:absolute;
          top:0;
          left:${Math.random() * 100}%;
          width:${size}px;
          height:${size}px;
          opacity:${0.2 + Math.random() * 0.25};
          animation-delay:-${Math.random() * 28}s;
          animation-duration:${28 + Math.random() * 22}s;
          margin-left:${(Math.random() - 0.5) * 40}px;
        `;
        svg.innerHTML = `
          <path d="M10 2 C 14 4, 17 8, 16 12 C 15 16, 12 18, 10 18 C 8 18, 5 16, 4 12 C 3 8, 6 4, 10 2 Z" fill="hsl(${hue})" opacity="0.85"></path>
          <path d="M10 2 C 11 8, 11 14, 10 18" stroke="hsl(var(--plum) / 0.35)" stroke-width="0.4" fill="none"></path>
        `;
        frag.appendChild(svg);
      }
      petalsEl.appendChild(frag);
    }

    // 5. Shooting Stars (3)
    const shootingEl = document.getElementById("layer-shooting");
    if (shootingEl) {
      for (let i = 0; i < 3; i++) {
        const star = document.createElement("span");
        star.className = "animate-shooting-star";
        star.style.cssText = `
          position:absolute;
          top:${5 + Math.random() * 40}%;
          left:-10vw;
          width:${90 + Math.random() * 60}px;
          height:1.5px;
          background:linear-gradient(90deg, transparent, hsl(var(--candlelight)) 40%, hsl(var(--gold)) 80%, transparent);
          box-shadow:0 0 8px hsl(var(--candlelight)), 0 0 18px hsl(var(--gold) / 0.6);
          border-radius:9999px;
          animation-delay:-${4 + Math.random() * 30}s;
          animation-duration:${14 + Math.random() * 10}s;
        `;
        shootingEl.appendChild(star);
      }
    }

    // 6. Hero dust motes (20) & twinkles (14)
    const heroDust = document.getElementById("hero-dust");
    if (heroDust) {
      for (let i = 0; i < 20; i++) {
        const size = 2 + Math.random() * 4;
        const el = document.createElement("span");
        el.className = "animate-dust-drift";
        el.style.cssText = `
          position:absolute;
          bottom:0;
          left:${Math.random() * 100}%;
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:radial-gradient(circle, hsl(var(--candlelight)) 0%, transparent 70%);
          opacity:${0.4 + Math.random() * 0.5};
          animation-delay:${Math.random() * 14}s;
          animation-duration:${10 + Math.random() * 12}s;
          box-shadow:0 0 6px hsl(var(--candlelight) / 0.7);
        `;
        heroDust.appendChild(el);
      }
    }

    const heroTwinkles = document.getElementById("hero-twinkles");
    if (heroTwinkles) {
      for (let i = 0; i < 14; i++) {
        const size = 2 + Math.random() * 3;
        const el = document.createElement("span");
        el.className = "animate-twinkle";
        el.style.cssText = `
          position:absolute;
          top:${10 + Math.random() * 55}%;
          left:${5 + Math.random() * 90}%;
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:hsl(var(--candlelight));
          box-shadow:0 0 8px hsl(var(--candlelight));
          animation-delay:${Math.random() * 3}s;
        `;
        heroTwinkles.appendChild(el);
      }
    }

    // 7. Countdown twinkles (40)
    const cdStars = document.getElementById("countdown-stars");
    if (cdStars) {
      for (let i = 0; i < 40; i++) {
        const size = 1 + Math.random() * 2.5;
        const el = document.createElement("span");
        el.className = "animate-twinkle";
        el.style.cssText = `
          position:absolute;
          top:${Math.random() * 100}%;
          left:${Math.random() * 100}%;
          width:${size}px;
          height:${size}px;
          border-radius:9999px;
          background:hsl(var(--candlelight));
          box-shadow:0 0 8px hsl(var(--candlelight));
          animation-delay:${Math.random() * 4}s;
        `;
        cdStars.appendChild(el);
      }
    }

    // 8. Cursor sparkle trail (desktop hover only)
    const trailEl = document.getElementById("layer-trail");
    if (trailEl && !window.matchMedia("(hover: none)").matches) {
      let lastTime = 0;
      window.addEventListener(
        "mousemove",
        (e) => {
          const now = performance.now();
          if (now - lastTime < 40) return;
          lastTime = now;

          const size = 4 + Math.random() * 4;
          const hue = Math.random() < 0.6 ? "var(--gold)" : "var(--candlelight)";
          const dot = document.createElement("span");
          dot.className = "animate-sparkle-trail";
          dot.style.cssText = `
            position:absolute;
            left:${e.clientX}px;
            top:${e.clientY}px;
            width:${size}px;
            height:${size}px;
            border-radius:9999px;
            background:radial-gradient(circle, hsl(${hue}) 0%, hsl(${hue}) 40%, transparent 70%);
            box-shadow:0 0 ${size * 2}px hsl(${hue}), 0 0 ${size * 5}px hsl(var(--candlelight) / 0.6);
            pointer-events:none;
          `;
          dot.addEventListener("animationend", () => dot.remove(), { once: true });
          trailEl.appendChild(dot);
        },
        { passive: true }
      );
    }
  }

  /* ==========================================================================
     Scroll Reveal & Countdown Drape Curtain Observer
     ========================================================================== */
  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      const cd = document.getElementById("countdown");
      if (cd) cd.classList.add("is-open");
      return;
    }

    const revealObs = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    const cdSection = document.getElementById("countdown");
    if (cdSection) {
      const drapeObs = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              cdSection.classList.add("is-open");
              obs.unobserve(cdSection);
            }
          });
        },
        { threshold: 0.35 }
      );
      drapeObs.observe(cdSection);
    }
  }

  /* ==========================================================================
     Live Countdown Timer
     ========================================================================== */
  function initCountdown() {
    const [y, m, d] = WEDDING_DATE.split("-").map(Number);
    const targetMs = Date.UTC(y, m - 1, d, 15, 0, 0);

    const elDays = document.getElementById("cd-days");
    const elHours = document.getElementById("cd-hours");
    const elMins = document.getElementById("cd-minutes");
    const elSecs = document.getElementById("cd-seconds");
    const pad = (n) => String(n).padStart(2, "0");

    const tick = () => {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        if (elDays) elDays.textContent = "00";
        if (elHours) elHours.textContent = "00";
        if (elMins) elMins.textContent = "00";
        if (elSecs) elSecs.textContent = "00";
        return;
      }
      if (elDays) elDays.textContent = pad(Math.floor(diff / 86400000));
      if (elHours) elHours.textContent = pad(Math.floor((diff / 3600000) % 24));
      if (elMins) elMins.textContent = pad(Math.floor((diff / 60000) % 60));
      if (elSecs) elSecs.textContent = pad(Math.floor((diff / 1000) % 60));
    };

    tick();
    setInterval(tick, 1000);
  }

  /* ==========================================================================
     FAQ Accordion
     ========================================================================== */
  function initFAQ() {
    const container = document.getElementById("faq-accordion");
    if (!container) return;

    const items = Array.from(container.querySelectorAll(".faq-item"));
    items.forEach((item) => {
      const trigger = item.querySelector(".faq-trigger");
      if (!trigger) return;
      trigger.addEventListener("click", () => {
        const wasOpen = item.classList.contains("is-open");
        items.forEach((other) => {
          other.classList.remove("is-open");
          const btn = other.querySelector(".faq-trigger");
          if (btn) btn.setAttribute("aria-expanded", "false");
        });
        if (!wasOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* ==========================================================================
     Gifts Toggle & Copy Bank Details
     ========================================================================== */
  function initGifts() {
    const toggleBtn = document.getElementById("gifts-toggle");
    const toggleLabel = document.getElementById("gifts-toggle-label");
    const panel = document.getElementById("bank-panel");

    if (toggleBtn && panel) {
      toggleBtn.addEventListener("click", () => {
        giftsOpen = !giftsOpen;
        panel.classList.toggle("is-open", giftsOpen);
        toggleBtn.setAttribute("aria-expanded", String(giftsOpen));
        if (toggleLabel) toggleLabel.textContent = t(giftsOpen ? "gifts.hide" : "gifts.reveal");
      });
    }

    document.querySelectorAll(".copy-btn").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.getAttribute("data-copy") || "";
        try {
          await navigator.clipboard.writeText(val);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = val;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        const iconCopy = btn.querySelector(".icon-copy");
        const iconCheck = btn.querySelector(".icon-check");
        if (iconCopy) iconCopy.hidden = true;
        if (iconCheck) iconCheck.hidden = false;
        setTimeout(() => {
          if (iconCopy) iconCopy.hidden = false;
          if (iconCheck) iconCheck.hidden = true;
        }, 2000);
      });
    });
  }

  /* ==========================================================================
     RSVP Form & Add to Calendar
     ========================================================================== */
  function initRSVP() {
    const form = document.getElementById("rsvp-form");
    const formView = document.getElementById("rsvp-form-view");
    const confYes = document.getElementById("rsvp-conf-yes");
    const confNo = document.getElementById("rsvp-conf-no");
    const allergiesField = document.getElementById("rsvp-allergies-field");
    const nameInput = document.getElementById("rsvp-name");
    const emailInput = document.getElementById("rsvp-email");
    const allergiesInput = document.getElementById("rsvp-allergies");
    const messageInput = document.getElementById("rsvp-message");
    const addCalBtn = document.getElementById("add-calendar-btn");

    const radios = document.querySelectorAll('input[name="attendance"]');
    radios.forEach((radio) => {
      radio.addEventListener("change", () => {
        if (allergiesField) {
          allergiesField.hidden = radio.value !== "yes" && radio.checked;
          const yesChecked = document.getElementById("rsvp-yes")?.checked;
          allergiesField.hidden = !yesChecked;
        }
      });
    });

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const attendance = document.getElementById("rsvp-no")?.checked ? "no" : "yes";
        const fullName = (nameInput?.value || "").trim();
        const email = (emailInput?.value || "").trim();
        const allergies = (allergiesInput?.value || "").trim();
        const message = (messageInput?.value || "").trim();

        if (!fullName) {
          showToast(t("rsvp.err.nameTitle"), t("rsvp.err.nameDesc"), true);
          nameInput?.focus();
          return;
        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showToast(t("rsvp.err.emailTitle"), t("rsvp.err.emailDesc"), true);
          emailInput?.focus();
          return;
        }

        try {
          const submissions = JSON.parse(localStorage.getItem("rsvp_submissions") || "[]");
          submissions.push({
            full_name: fullName,
            email: email || null,
            attendance,
            dietary_requirements: attendance === "yes" ? allergies || null : null,
            message: message || null,
            submitted_at: new Date().toISOString(),
          });
          localStorage.setItem("rsvp_submissions", JSON.stringify(submissions));
        } catch {}

        if (formView) formView.hidden = true;
        if (attendance === "no") {
          if (confNo) confNo.hidden = false;
          confNo?.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          if (confYes) confYes.hidden = false;
          confYes?.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }

    if (addCalBtn) {
      addCalBtn.addEventListener("click", () => {
        const pad = (n) => String(n).padStart(2, "0");
        const start = new Date(Date.UTC(2027, 6, 27, 17, 0));
        const end = new Date(Date.UTC(2027, 6, 28, 0, 0));
        const fmt = (dt) =>
          `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}00Z`;
        const title = "Lucia & Matteo's Wedding";
        const location = "Château de la Couronne, 16380 Marthon, France";
        const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);

        if (!isIOS) {
          const gcal = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${fmt(start)}/${fmt(end)}&location=${encodeURIComponent(location)}&details=${encodeURIComponent("Lucia & Matteo's Wedding Celebration")}`;
          if (window.open(gcal, "_blank", "noopener,noreferrer")) return;
        }

        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Lucia-Matteo//Wedding//EN",
          "BEGIN:VEVENT",
          `UID:${Date.now()}@lucia-matteo-wedding`,
          `DTSTAMP:${fmt(new Date())}`,
          `DTSTART:${fmt(start)}`,
          `DTEND:${fmt(end)}`,
          `SUMMARY:${title}`,
          `LOCATION:${location}`,
          "DESCRIPTION:Lucia & Matteo's Wedding Celebration",
          "END:VEVENT",
          "END:VCALENDAR",
        ].join("\r\n");

        if (isIOS) {
          window.location.href = `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
          return;
        }

        const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "lucia-matteo-wedding.ics";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    }
  }

  /* ==========================================================================
     Bootstrap
     ========================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang === "en" || lang === "es") applyLanguage(lang);
      });
    });

    applyLanguage(currentLang);
    initAudioAndIntro();
    initParticles();
    initCountdown();
    initFAQ();
    initGifts();
    initRSVP();
  });
})();
