// Top-Down Dodge Muscle Car <-> Articulated Transformer Loader & Page Transitions
(function initGameLoader() {
  const TRANSITION_KEY = 'pk_car_transition';
  const TRACK_RADIUS = 112;
  const TRACK_CIRCUMFERENCE = 2 * Math.PI * TRACK_RADIUS;

  function buildLoaderOverlay() {
    if (document.getElementById('game-loader')) {
      return document.getElementById('game-loader');
    }

    const overlay = document.createElement('div');
    overlay.id = 'game-loader';
    overlay.setAttribute('aria-live', 'polite');
    overlay.setAttribute('aria-label', 'Loading portfolio');

    overlay.innerHTML = `
      <div class="loader-stage">
        <svg class="loader-track-svg" viewBox="0 0 280 280" aria-hidden="true">
          <defs>
            <linearGradient id="trackGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#f59e0b" />
              <stop offset="55%" stop-color="#fbbf24" />
              <stop offset="100%" stop-color="#38b2ac" />
            </linearGradient>
          </defs>
          <!-- Circular Road Track -->
          <circle cx="140" cy="140" r="98" fill="none" stroke="rgba(15, 23, 42, 0.92)" stroke-width="28" />
          <circle cx="140" cy="140" r="112" fill="none" stroke="rgba(251, 191, 36, 0.22)" stroke-width="1.5" />
          <circle cx="140" cy="140" r="84" fill="none" stroke="rgba(56, 178, 172, 0.24)" stroke-width="1.5" />
          <circle class="track-dashes" cx="140" cy="140" r="98" fill="none" stroke="rgba(251, 191, 36, 0.35)" stroke-width="2" stroke-dasharray="10 10" />
          <!-- Progress Ring -->
          <circle class="track-progress" cx="140" cy="140" r="112" fill="none" stroke="url(#trackGlow)" stroke-width="4" stroke-linecap="round"
            stroke-dasharray="${TRACK_CIRCUMFERENCE.toFixed(2)}"
            stroke-dashoffset="${TRACK_CIRCUMFERENCE.toFixed(2)}" />
        </svg>

        <div class="transform-burst" aria-hidden="true"></div>

        <div class="mech-orbit" aria-hidden="true">
          <div class="mech-carrier">
            <div class="car-exhaust-trail"></div>

            <!-- Robotic Inner Skeleton (unfolds from inside the Dodge car) -->
            <svg class="mech-skeleton" viewBox="-70 -90 140 180">
              <!-- Shoulder Tires -->
              <g class="skel-part skel-shoulder-l">
                <rect x="-46" y="-40" width="13" height="24" rx="5" fill="#111827" stroke="#64748b" stroke-width="1.5" />
                <rect x="-48" y="-44" width="22" height="14" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4" />
                <circle cx="-41" cy="-37" r="2.6" fill="#e2e8f0" />
                <circle cx="-33" cy="-37" r="2.6" fill="#e2e8f0" />
              </g>
              <g class="skel-part skel-shoulder-r">
                <rect x="33" y="-40" width="13" height="24" rx="5" fill="#111827" stroke="#64748b" stroke-width="1.5" />
                <rect x="26" y="-44" width="22" height="14" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4" />
                <circle cx="33" cy="-37" r="2.6" fill="#e2e8f0" />
                <circle cx="41" cy="-37" r="2.6" fill="#e2e8f0" />
              </g>

              <!-- Arms, Forearms & Hands -->
              <g class="skel-part skel-arm-l">
                <rect x="-45" y="-22" width="11" height="20" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.3" />
                <rect x="-47" y="-2" width="14" height="26" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4" />
                <rect x="-43" y="2" width="4" height="18" fill="#111827" />
                <polygon points="-45,25 -34,25 -36,36 -43,36" fill="#334155" stroke="#0f172a" stroke-width="1.2" />
              </g>
              <g class="skel-part skel-arm-r">
                <rect x="34" y="-22" width="11" height="20" rx="3" fill="#475569" stroke="#0f172a" stroke-width="1.3" />
                <rect x="33" y="-2" width="14" height="26" rx="4" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4" />
                <rect x="39" y="2" width="4" height="18" fill="#111827" />
                <polygon points="34,25 45,25 43,36 36,36" fill="#334155" stroke="#0f172a" stroke-width="1.2" />
              </g>

              <!-- Legs, Knee Joints, Ankle Tires & Armored Boots -->
              <g class="skel-part skel-leg-l">
                <rect x="-24" y="14" width="16" height="26" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="1.4" />
                <circle cx="-16" cy="41" r="5" fill="#334155" stroke="#fbbf24" stroke-width="1.3" />
                <rect x="-28" y="45" width="21" height="32" rx="4" fill="#475569" stroke="#0f172a" stroke-width="1.4" />
                <rect x="-34" y="58" width="8" height="18" rx="3" fill="#111827" stroke="#64748b" stroke-width="1.2" />
                <polygon points="-31,75 -6,75 -4,84 -33,84" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4" />
              </g>
              <g class="skel-part skel-leg-r">
                <rect x="8" y="14" width="16" height="26" rx="4" fill="#64748b" stroke="#0f172a" stroke-width="1.4" />
                <circle cx="16" cy="41" r="5" fill="#334155" stroke="#fbbf24" stroke-width="1.3" />
                <rect x="7" y="45" width="21" height="32" rx="4" fill="#475569" stroke="#0f172a" stroke-width="1.4" />
                <rect x="26" y="58" width="8" height="18" rx="3" fill="#111827" stroke="#64748b" stroke-width="1.2" />
                <polygon points="6,75 31,75 33,84 4,84" fill="#f59e0b" stroke="#0f172a" stroke-width="1.4" />
              </g>

              <!-- Ribbed Metallic Abdomen & Pelvis -->
              <g class="skel-part skel-torso">
                <polygon points="-24,-18 24,-18 17,12 -17,12" fill="#475569" stroke="#0f172a" stroke-width="1.5" />
                <line x1="-17" y1="-10" x2="17" y2="-10" stroke="#1e293b" stroke-width="2.5" />
                <line x1="-15" y1="-3" x2="15" y2="-3" stroke="#1e293b" stroke-width="2.5" />
                <line x1="-13" y1="4" x2="13" y2="4" stroke="#1e293b" stroke-width="2.5" />
                <polygon points="-14,10 14,10 9,23 -9,23" fill="#94a3b8" stroke="#0f172a" stroke-width="1.4" />
              </g>

              <!-- Dodge Grille & Twin Headlight Chest Bumper -->
              <g class="skel-part skel-grille">
                <rect x="-27" y="-29" width="54" height="13" rx="3" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.4" />
                <rect x="-24" y="-26.5" width="48" height="8" rx="1.5" fill="#1e293b" />
                <circle cx="-20" cy="-22.5" r="2.5" fill="#f8fafc" />
                <circle cx="-14" cy="-22.5" r="2.5" fill="#f8fafc" />
                <circle cx="14" cy="-22.5" r="2.5" fill="#f8fafc" />
                <circle cx="20" cy="-22.5" r="2.5" fill="#f8fafc" />
                <rect x="-15" y="-17" width="4" height="2" rx="0.8" fill="#f97316" />
                <rect x="11" y="-17" width="4" height="2" rx="0.8" fill="#f97316" />
              </g>

              <!-- Bumblebee-style Yellow Head, Antennae & Glowing Blue Eyes -->
              <g class="skel-part skel-head">
                <rect x="-11" y="-66" width="22" height="22" rx="7" fill="#fbbf24" stroke="#0f172a" stroke-width="1.5" />
                <rect x="-10" y="-76" width="2.5" height="12" rx="1" fill="#94a3b8" stroke="#0f172a" stroke-width="0.9" />
                <rect x="7.5" y="-76" width="2.5" height="12" rx="1" fill="#94a3b8" stroke="#0f172a" stroke-width="0.9" />
                <rect x="-8" y="-58" width="16" height="6.5" rx="2" fill="#0f172a" />
                <rect class="mech-eye" x="-6.5" y="-56.5" width="5" height="3.2" rx="1" fill="#38bdf8" />
                <rect class="mech-eye" x="1.5" y="-56.5" width="5" height="3.2" rx="1" fill="#38bdf8" />
                <polygon points="-5,-50 5,-50 4,-43 -4,-43" fill="#94a3b8" stroke="#0f172a" stroke-width="1.1" />
              </g>
            </svg>

            <!-- Real Top-Down Dodge Car Sliced into Articulated Transforming Panels -->
            <div class="car-rig">
              <img class="car-slice part-roof" src="loader-car.png" alt="" />
              <img class="car-slice part-door-l" src="loader-car.png" alt="" />
              <img class="car-slice part-door-r" src="loader-car.png" alt="" />
              <img class="car-slice part-fender-fl" src="loader-car.png" alt="" />
              <img class="car-slice part-fender-fr" src="loader-car.png" alt="" />
              <img class="car-slice part-rear-l" src="loader-car.png" alt="" />
              <img class="car-slice part-rear-r" src="loader-car.png" alt="" />
              <img class="car-slice part-hood-chest" src="loader-car.png" alt="" />
            </div>
          </div>
        </div>
      </div>

      <div class="loader-hud">
        <div class="loader-status">Loading Portfolio</div>
        <div class="loader-percent">0%</div>
      </div>
    `;

    document.body.prepend(overlay);
    return overlay;
  }

  const overlay = buildLoaderOverlay();
  const progressCircle = overlay.querySelector('.track-progress');
  const statusEl = overlay.querySelector('.loader-status');
  const percentEl = overlay.querySelector('.loader-percent');

  let isNavigating = false;

  function setProgress(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
    const offset = TRACK_CIRCUMFERENCE * (1 - clamped / 100);
    if (progressCircle) {
      progressCircle.style.strokeDashoffset = offset.toFixed(2);
    }
    if (percentEl) {
      percentEl.textContent = `${Math.round(clamped)}%`;
    }
  }

  function runEntrySequence() {
    const fromTransition = sessionStorage.getItem(TRANSITION_KEY) === '1';
    if (fromTransition) {
      sessionStorage.removeItem(TRANSITION_KEY);
    }

    const driveDuration = fromTransition ? 750 : 1250;
    const startTime = performance.now();
    let pageLoaded = document.readyState === 'complete';

    if (!pageLoaded) {
      window.addEventListener(
        'load',
        () => {
          pageLoaded = true;
        },
        { once: true }
      );
    }

    overlay.classList.remove('is-hidden', 'is-centered', 'is-robot', 'is-bursting');
    overlay.classList.add('is-driving');
    statusEl.textContent = fromTransition ? 'Driving To Page' : 'Loading Portfolio';
    setProgress(0);

    function tick(now) {
      if (isNavigating) return;
      const elapsed = now - startTime;
      const timeRatio = Math.min(1, elapsed / driveDuration);
      const maxPct = pageLoaded ? 100 : 92;
      const pct = Math.min(maxPct, timeRatio * 100);
      setProgress(pct);

      if (timeRatio >= 1 && pageLoaded) {
        setProgress(100);
        transformCarToRobot();
        return;
      }

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function transformCarToRobot() {
    if (isNavigating) return;
    overlay.classList.remove('is-driving');
    overlay.classList.add('is-centered');
    statusEl.textContent = '';
    if (percentEl) percentEl.textContent = '';

    setTimeout(() => {
      if (isNavigating) return;
      overlay.classList.add('is-robot', 'is-bursting');

      setTimeout(() => {
        if (isNavigating) return;
        overlay.classList.add('is-hidden');
      }, 820);
    }, 280);
  }

  function navigateWithTransformer(targetUrl) {
    if (!targetUrl || isNavigating) return;
    isNavigating = true;
    sessionStorage.setItem(TRANSITION_KEY, '1');

    // Open overlay as Transformer, then mechanically fold back into the Dodge car
    overlay.classList.remove('is-hidden', 'is-driving', 'is-bursting');
    overlay.classList.add('is-centered', 'is-robot');
    statusEl.textContent = '';
    if (percentEl) percentEl.textContent = '';
    setProgress(100);

    requestAnimationFrame(() => {
      setTimeout(() => {
        overlay.classList.remove('is-robot');
        overlay.classList.add('is-bursting');
        statusEl.textContent = 'Loading Next Page';

        setTimeout(() => {
          overlay.classList.remove('is-centered');
          overlay.classList.add('is-driving');
          setProgress(35);

          setTimeout(() => {
            window.location.href = targetUrl;
          }, 420);
        }, 480);
      }, 220);
    });
  }

  window.navigateWithLoader = navigateWithTransformer;

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href]');
    if (!link) return;
    if (link.target === '_blank' || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const href = link.getAttribute('href') || '';
    if (href.startsWith('#') || href.startsWith('http') || href.startsWith('mailto:') || href.endsWith('.pdf')) {
      return;
    }

    if (href.endsWith('.html')) {
      e.preventDefault();
      navigateWithTransformer(href);
    }
  });

  window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
      isNavigating = false;
      overlay.classList.add('is-hidden');
    }
  });

  runEntrySequence();
})();
