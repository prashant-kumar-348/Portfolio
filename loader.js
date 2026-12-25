// Top-Down Dodge Car <-> Detailed Motorsport Transformer Loader & Particle FX
(function initGameLoader() {
  const TRANSITION_KEY = 'pk_car_transition';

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
        <div class="stage-spotlight" aria-hidden="true"></div>
        <canvas class="loader-fx-canvas" width="280" height="280" aria-hidden="true"></canvas>

        <svg class="loader-track-svg" viewBox="0 0 280 280" aria-hidden="true">
          <defs>
            <radialGradient id="asphaltGrad" cx="50%" cy="50%" r="50%">
              <stop offset="56%" stop-color="#121722" />
              <stop offset="76%" stop-color="#1d2536" />
              <stop offset="93%" stop-color="#131824" />
              <stop offset="100%" stop-color="#0d111a" />
            </radialGradient>
            <pattern id="checkeredLine" width="6" height="6" patternUnits="userSpaceOnUse">
              <rect width="3" height="3" fill="#f8fafc" />
              <rect x="3" width="3" height="3" fill="#0f172a" />
              <rect y="3" width="3" height="3" fill="#0f172a" />
              <rect x="3" y="3" width="3" height="3" fill="#f8fafc" />
            </pattern>
          </defs>

          <!-- Outer Steel Barrier Wall -->
          <circle cx="140" cy="140" r="118.5" fill="none" stroke="rgba(148, 163, 184, 0.16)" stroke-width="2" />
          <circle cx="140" cy="140" r="78" fill="none" stroke="rgba(148, 163, 184, 0.12)" stroke-width="1.5" />

          <!-- Motorsport Circuit Asphalt -->
          <circle cx="140" cy="140" r="98" fill="none" stroke="url(#asphaltGrad)" stroke-width="33" />

          <!-- Racing Apex Rumble Kerbs (Outer & Inner) -->
          <circle cx="140" cy="140" r="115" fill="none" stroke="#d97706" stroke-width="3.4" stroke-dasharray="11 11" opacity="0.8" />
          <circle cx="140" cy="140" r="115" fill="none" stroke="#e2e8f0" stroke-width="3.4" stroke-dasharray="11 11" stroke-dashoffset="11" opacity="0.58" />
          <circle cx="140" cy="140" r="81" fill="none" stroke="#38b2ac" stroke-width="2.5" stroke-dasharray="9 9" opacity="0.6" />
          <circle cx="140" cy="140" r="81" fill="none" stroke="#1e293b" stroke-width="2.5" stroke-dasharray="9 9" stroke-dashoffset="9" opacity="0.88" />

          <!-- Rubber Tire Groove & Drift Skid Arcs -->
          <circle cx="140" cy="140" r="98" fill="none" stroke="rgba(2, 6, 23, 0.48)" stroke-width="14" />
          <path d="M 218 82 A 98 98 0 0 1 232 162" fill="none" stroke="rgba(2, 6, 23, 0.52)" stroke-width="4" stroke-linecap="round" />
          <path d="M 213 86 A 92 92 0 0 1 226 158" fill="none" stroke="rgba(2, 6, 23, 0.38)" stroke-width="3" stroke-linecap="round" />
          <path d="M 62 198 A 98 98 0 0 1 48 118" fill="none" stroke="rgba(2, 6, 23, 0.52)" stroke-width="4" stroke-linecap="round" />
          <path d="M 67 194 A 92 92 0 0 1 54 122" fill="none" stroke="rgba(2, 6, 23, 0.38)" stroke-width="3" stroke-linecap="round" />

          <!-- Painted Center Lane Dashes -->
          <circle class="track-dashes" cx="140" cy="140" r="98" fill="none" stroke="rgba(248, 250, 252, 0.42)" stroke-width="2" stroke-dasharray="10 12" />

          <!-- Checkered Start / Finish Line (12 o'clock) -->
          <rect x="136.5" y="25.5" width="7" height="31" rx="1" fill="url(#checkeredLine)" opacity="0.88" />

          <!-- Trackside Barrier Marker Lights (N / E / S / W) -->
          <circle cx="140" cy="21" r="2.1" fill="#fbbf24" opacity="0.75" />
          <circle cx="259" cy="140" r="2.1" fill="#38b2ac" opacity="0.7" />
          <circle cx="140" cy="259" r="2.1" fill="#fbbf24" opacity="0.75" />
          <circle cx="21" cy="140" r="2.1" fill="#38b2ac" opacity="0.7" />

          <!-- Center Pit-Pad (visible while driving) -->
          <g class="center-pit-pad">
            <circle cx="140" cy="140" r="64" fill="rgba(15, 23, 42, 0.58)" stroke="rgba(148, 163, 184, 0.14)" stroke-width="1" />
            <circle cx="140" cy="140" r="56" fill="none" stroke="rgba(56, 178, 172, 0.16)" stroke-width="2" stroke-dasharray="2 8" />
          </g>
        </svg>

        <div class="mech-orbit" aria-hidden="true">
          <div class="mech-carrier">
            <div class="car-headlight-cast" aria-hidden="true"></div>
            <div class="car-wake car-wake-top" aria-hidden="true"></div>
            <div class="car-wake car-wake-bottom" aria-hidden="true"></div>

            <!-- Detailed Metallic Mechanical Frame -->
            <svg class="mech-skeleton" viewBox="-74 -92 148 184">
              <defs>
                <linearGradient id="steelDark" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#64748b" />
                  <stop offset="45%" stop-color="#334155" />
                  <stop offset="100%" stop-color="#0f172a" />
                </linearGradient>
                <linearGradient id="steelLight" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#cbd5e1" />
                  <stop offset="50%" stop-color="#94a3b8" />
                  <stop offset="100%" stop-color="#475569" />
                </linearGradient>
                <linearGradient id="amberArmor" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#fcd34d" />
                  <stop offset="45%" stop-color="#f59e0b" />
                  <stop offset="100%" stop-color="#b45309" />
                </linearGradient>
                <linearGradient id="chromeBar" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#f8fafc" />
                  <stop offset="45%" stop-color="#cbd5e1" />
                  <stop offset="100%" stop-color="#64748b" />
                </linearGradient>
                <radialGradient id="rubberTire" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#475569" />
                  <stop offset="65%" stop-color="#1e293b" />
                  <stop offset="100%" stop-color="#090d16" />
                </radialGradient>
                <radialGradient id="eyeOptic" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#e0f2fe" />
                  <stop offset="55%" stop-color="#38bdf8" />
                  <stop offset="100%" stop-color="#0284c7" />
                </radialGradient>
              </defs>

              <!-- Back Exhaust Stacks & Turret Pipes -->
              <g class="skel-part skel-back">
                <rect x="-21" y="-51" width="5.5" height="18" rx="2" fill="url(#chromeBar)" stroke="#0f172a" stroke-width="1" />
                <line x1="-21" y1="-46" x2="-15.5" y2="-46" stroke="#334155" stroke-width="1" />
                <rect x="15.5" y="-51" width="5.5" height="18" rx="2" fill="url(#chromeBar)" stroke="#0f172a" stroke-width="1" />
                <line x1="15.5" y1="-46" x2="21" y2="-46" stroke="#334155" stroke-width="1" />
              </g>

              <!-- Shoulder Tires, Rim Hubs & Dodge Headlight Pods -->
              <g class="skel-part skel-shoulder-l">
                <rect x="-48" y="-38" width="14" height="24" rx="5" fill="url(#rubberTire)" stroke="#0b0d12" stroke-width="1.4" />
                <line x1="-47" y1="-32" x2="-35" y2="-32" stroke="#0f172a" stroke-width="1.4" />
                <line x1="-47" y1="-26" x2="-35" y2="-26" stroke="#0f172a" stroke-width="1.4" />
                <line x1="-47" y1="-20" x2="-35" y2="-20" stroke="#0f172a" stroke-width="1.4" />
                <rect x="-46" y="-44" width="21" height="12" rx="3" fill="url(#amberArmor)" stroke="#0f172a" stroke-width="1.2" />
                <circle cx="-40" cy="-38" r="2.3" fill="#f8fafc" stroke="#1e293b" stroke-width="0.7" />
                <circle cx="-33" cy="-38" r="2.3" fill="#f8fafc" stroke="#1e293b" stroke-width="0.7" />
              </g>
              <g class="skel-part skel-shoulder-r">
                <rect x="34" y="-38" width="14" height="24" rx="5" fill="url(#rubberTire)" stroke="#0b0d12" stroke-width="1.4" />
                <line x1="35" y1="-32" x2="47" y2="-32" stroke="#0f172a" stroke-width="1.4" />
                <line x1="35" y1="-26" x2="47" y2="-26" stroke="#0f172a" stroke-width="1.4" />
                <line x1="35" y1="-20" x2="47" y2="-20" stroke="#0f172a" stroke-width="1.4" />
                <rect x="25" y="-44" width="21" height="12" rx="3" fill="url(#amberArmor)" stroke="#0f172a" stroke-width="1.2" />
                <circle cx="33" cy="-38" r="2.3" fill="#f8fafc" stroke="#1e293b" stroke-width="0.7" />
                <circle cx="40" cy="-38" r="2.3" fill="#f8fafc" stroke="#1e293b" stroke-width="0.7" />
              </g>

              <!-- Articulated Arms, Forearm Vents & Hands -->
              <g class="skel-part skel-arm-l">
                <rect x="-43" y="-22" width="10" height="19" rx="2.5" fill="url(#steelDark)" stroke="#0b0d12" stroke-width="1.2" />
                <circle cx="-38" cy="-3" r="4.4" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="1" />
                <circle cx="-38" cy="-3" r="1.5" fill="#fbbf24" />
                <rect x="-45" y="-1" width="13" height="25" rx="3.5" fill="url(#amberArmor)" stroke="#0b0d12" stroke-width="1.2" />
                <rect x="-42" y="2" width="3.5" height="18" fill="#18181b" opacity="0.88" />
                <rect x="-47" y="6" width="2.2" height="10" rx="1" fill="url(#chromeBar)" />
                <polygon points="-44,25 -33,25 -34,35 -43,35" fill="url(#steelDark)" stroke="#0b0d12" stroke-width="1.1" />
                <line x1="-41" y1="31" x2="-41" y2="38" stroke="#94a3b8" stroke-width="1.7" stroke-linecap="round" />
                <line x1="-38" y1="31" x2="-38" y2="39" stroke="#94a3b8" stroke-width="1.7" stroke-linecap="round" />
                <line x1="-35" y1="31" x2="-35" y2="37" stroke="#94a3b8" stroke-width="1.7" stroke-linecap="round" />
              </g>
              <g class="skel-part skel-arm-r">
                <rect x="33" y="-22" width="10" height="19" rx="2.5" fill="url(#steelDark)" stroke="#0b0d12" stroke-width="1.2" />
                <circle cx="38" cy="-3" r="4.4" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="1" />
                <circle cx="38" cy="-3" r="1.5" fill="#fbbf24" />
                <rect x="32" y="-1" width="13" height="25" rx="3.5" fill="url(#amberArmor)" stroke="#0b0d12" stroke-width="1.2" />
                <rect x="38.5" y="2" width="3.5" height="18" fill="#18181b" opacity="0.88" />
                <rect x="44.8" y="6" width="2.2" height="10" rx="1" fill="url(#chromeBar)" />
                <polygon points="33,25 44,25 43,35 34,35" fill="url(#steelDark)" stroke="#0b0d12" stroke-width="1.1" />
                <line x1="35" y1="31" x2="35" y2="37" stroke="#94a3b8" stroke-width="1.7" stroke-linecap="round" />
                <line x1="38" y1="31" x2="38" y2="39" stroke="#94a3b8" stroke-width="1.7" stroke-linecap="round" />
                <line x1="41" y1="31" x2="41" y2="38" stroke="#94a3b8" stroke-width="1.7" stroke-linecap="round" />
              </g>

              <!-- Legs, Thigh Armor Plates, Knee Servos & Ankle Tires -->
              <g class="skel-part skel-leg-l">
                <rect x="-24" y="12" width="15" height="25" rx="3.5" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="1.2" />
                <polygon points="-25,13 -16,13 -18,28 -25,26" fill="url(#amberArmor)" stroke="#0b0d12" stroke-width="0.9" />
                <circle cx="-16" cy="39" r="5.2" fill="url(#steelDark)" stroke="#cbd5e1" stroke-width="1.1" />
                <circle cx="-16" cy="39" r="1.8" fill="#fbbf24" />
                <rect x="-27" y="43" width="20" height="31" rx="3.5" fill="url(#steelDark)" stroke="#0b0d12" stroke-width="1.2" />
                <rect x="-33" y="55" width="7" height="17" rx="2.5" fill="url(#rubberTire)" stroke="#0b0d12" stroke-width="1.1" />
                <polygon points="-29,73 -7,73 -5,81 -31,81" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="1.2" />
              </g>
              <g class="skel-part skel-leg-r">
                <rect x="9" y="12" width="15" height="25" rx="3.5" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="1.2" />
                <polygon points="16,13 25,13 25,26 18,28" fill="url(#amberArmor)" stroke="#0b0d12" stroke-width="0.9" />
                <circle cx="16" cy="39" r="5.2" fill="url(#steelDark)" stroke="#cbd5e1" stroke-width="1.1" />
                <circle cx="16" cy="39" r="1.8" fill="#fbbf24" />
                <rect x="7" y="43" width="20" height="31" rx="3.5" fill="url(#steelDark)" stroke="#0b0d12" stroke-width="1.2" />
                <rect x="26" y="55" width="7" height="17" rx="2.5" fill="url(#rubberTire)" stroke="#0b0d12" stroke-width="1.1" />
                <polygon points="7,73 29,73 31,81 5,81" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="1.2" />
              </g>

              <!-- Metallic Ribbed Abdomen, Belt & Pelvis -->
              <g class="skel-part skel-torso">
                <polygon points="-23,-17 23,-17 16,12 -16,12" fill="url(#steelDark)" stroke="#0b0d12" stroke-width="1.4" />
                <line x1="-17" y1="-10" x2="17" y2="-10" stroke="#0f172a" stroke-width="2.2" />
                <line x1="-15" y1="-3" x2="15" y2="-3" stroke="#0f172a" stroke-width="2.2" />
                <line x1="-13" y1="4" x2="13" y2="4" stroke="#0f172a" stroke-width="2.2" />
                <line x1="-7" y1="-14" x2="-4" y2="10" stroke="#94a3b8" stroke-width="1.4" opacity="0.65" />
                <line x1="7" y1="-14" x2="4" y2="10" stroke="#94a3b8" stroke-width="1.4" opacity="0.65" />
                <polygon points="-14,10 14,10 9,22 -9,22" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="1.3" />
                <rect x="-4" y="12" width="8" height="5" rx="1" fill="url(#amberArmor)" stroke="#0b0d12" stroke-width="0.9" />
              </g>

              <!-- Chrome Dodge Front Grille & Twin Headlights -->
              <g class="skel-part skel-grille">
                <rect x="-26" y="-28" width="52" height="12" rx="2.5" fill="url(#chromeBar)" stroke="#0b0d12" stroke-width="1.2" />
                <rect x="-23" y="-25.5" width="46" height="7" rx="1" fill="#0f172a" />
                <line x1="-22" y1="-22" x2="22" y2="-22" stroke="#475569" stroke-width="0.9" />
                <circle cx="-19" cy="-22" r="2.2" fill="#f8fafc" stroke="#334155" stroke-width="0.6" />
                <circle cx="-13.5" cy="-22" r="2.2" fill="#f8fafc" stroke="#334155" stroke-width="0.6" />
                <circle cx="13.5" cy="-22" r="2.2" fill="#f8fafc" stroke="#334155" stroke-width="0.6" />
                <circle cx="19" cy="-22" r="2.2" fill="#f8fafc" stroke="#334155" stroke-width="0.6" />
                <rect x="-15" y="-17.2" width="3.5" height="1.6" rx="0.6" fill="#f59e0b" />
                <rect x="11.5" y="-17.2" width="3.5" height="1.6" rx="0.6" fill="#f59e0b" />
              </g>

              <!-- Sculpted Bumblebee-style Helmet & Sapphire Optics -->
              <g class="skel-part skel-head">
                <rect x="-10.5" y="-64" width="21" height="21" rx="6" fill="url(#amberArmor)" stroke="#0b0d12" stroke-width="1.3" />
                <rect x="-2.2" y="-63.5" width="4.4" height="6" rx="1" fill="url(#steelLight)" opacity="0.85" />
                <rect x="-9.5" y="-73" width="2.2" height="11" rx="0.8" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="0.8" />
                <rect x="7.3" y="-73" width="2.2" height="11" rx="0.8" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="0.8" />
                <rect x="-7.5" y="-56.5" width="15" height="6" rx="1.8" fill="#0b0d12" />
                <ellipse class="mech-eye" cx="-3.6" cy="-53.5" rx="2.6" ry="1.5" fill="url(#eyeOptic)" />
                <ellipse class="mech-eye" cx="3.6" cy="-53.5" rx="2.6" ry="1.5" fill="url(#eyeOptic)" />
                <polygon points="-5,-49 5,-49 3.8,-42 -3.8,-42" fill="url(#steelLight)" stroke="#0b0d12" stroke-width="1" />
              </g>
            </svg>

            <!-- Real Top-Down Dodge Car Sliced into Articulated Panels -->
            <div class="car-rig">
              <div class="car-brakelights" aria-hidden="true"></div>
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
  const statusEl = overlay.querySelector('.loader-status');
  const percentEl = overlay.querySelector('.loader-percent');
  const orbitEl = overlay.querySelector('.mech-orbit');
  const fxCanvas = overlay.querySelector('.loader-fx-canvas');
  const fxCtx = fxCanvas ? fxCanvas.getContext('2d') : null;

  let isNavigating = false;
  let particles = [];
  let skidMarks = [];
  let fxFrameId = null;
  let orbitAngle = -Math.PI / 2;
  let lastFxTime = performance.now();

  function spawnDriveParticles() {
    if (!fxCtx || !overlay.classList.contains('is-driving')) return;
    const radius = 98;
    const cx = 140 + Math.cos(orbitAngle) * radius;
    const cy = 140 + Math.sin(orbitAngle) * radius;
    // Radial unit vector (for left/right tire separation) & rear tangent vector
    const radX = Math.cos(orbitAngle);
    const radY = Math.sin(orbitAngle);
    const backX = Math.sin(orbitAngle);
    const backY = -Math.cos(orbitAngle);

    // Twin fading rubber tire tread marks under the rear wheels
    [-9, 9].forEach((tireOffset) => {
      const rx = 140 + radX * (radius + tireOffset) + backX * 32;
      const ry = 140 + radY * (radius + tireOffset) + backY * 32;
      skidMarks.push({
        x1: rx,
        y1: ry,
        x2: rx + backX * 7,
        y2: ry + backY * 7,
        alpha: 0.38,
        decay: 0.015,
      });
    });

    // Balanced tire smoke behind left and right rear wheels
    [-8, 8].forEach((tireOffset) => {
      if (Math.random() > 0.78) return;
      const tx = 140 + radX * (radius + tireOffset) + backX * 42;
      const ty = 140 + radY * (radius + tireOffset) + backY * 42;
      particles.push({
        x: tx + (Math.random() - 0.5) * 4,
        y: ty + (Math.random() - 0.5) * 4,
        vx: backX * (0.4 + Math.random() * 0.45) + (Math.random() - 0.5) * 0.3,
        vy: backY * (0.4 + Math.random() * 0.45) + (Math.random() - 0.5) * 0.3,
        r: 2.5 + Math.random() * 2.3,
        grow: 0.14,
        alpha: 0.34,
        decay: 0.016,
        color: '215, 224, 236',
      });
    });

    // Exhaust ember sparks right out of the tailpipes
    if (Math.random() < 0.45) {
      particles.push({
        x: cx + backX * 47 + (Math.random() - 0.5) * 6,
        y: cy + backY * 47 + (Math.random() - 0.5) * 6,
        vx: backX * (1.05 + Math.random() * 0.95) + (Math.random() - 0.5) * 0.45,
        vy: backY * (1.05 + Math.random() * 0.95) + (Math.random() - 0.5) * 0.45,
        r: 1.2 + Math.random() * 1.0,
        grow: -0.02,
        alpha: 0.85,
        decay: 0.04,
        color: '251, 191, 36',
      });
    }
  }

  function spawnTransformSparks() {
    if (!fxCtx) return;
    for (let i = 0; i < 18; i++) {
      const a = (Math.PI * 2 * i) / 18 + (Math.random() - 0.5) * 0.3;
      const spd = 1.1 + Math.random() * 1.8;
      particles.push({
        x: 140 + Math.cos(a) * 16,
        y: 140 + Math.sin(a) * 16,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        r: 1.3 + Math.random() * 1.2,
        grow: -0.015,
        alpha: 0.88,
        decay: 0.032,
        color: i % 3 === 0 ? '226, 232, 240' : '251, 191, 36',
      });
    }
  }

  function getLiveOrbitAngle() {
    if (!orbitEl) return orbitAngle;
    const t = getComputedStyle(orbitEl).transform;
    if (t && t !== 'none') {
      const m = t.match(/matrix\(([^)]+)\)/);
      if (m) {
        const parts = m[1].split(',').map(Number);
        if (parts.length >= 2 && Number.isFinite(parts[0]) && Number.isFinite(parts[1])) {
          return Math.atan2(parts[1], parts[0]) - Math.PI / 2;
        }
      }
    }
    return -Math.PI / 2;
  }

  function stepFx(now) {
    if (!fxCtx) return;
    lastFxTime = now;

    if (overlay.classList.contains('is-driving')) {
      orbitAngle = getLiveOrbitAngle();
      spawnDriveParticles();
    }

    fxCtx.clearRect(0, 0, 280, 280);

    // Render fading rubber tire tracks on the asphalt
    fxCtx.lineWidth = 3;
    fxCtx.lineCap = 'round';
    for (let i = skidMarks.length - 1; i >= 0; i--) {
      const s = skidMarks[i];
      s.alpha -= s.decay;
      if (s.alpha <= 0) {
        skidMarks.splice(i, 1);
        continue;
      }
      fxCtx.beginPath();
      fxCtx.moveTo(s.x1, s.y1);
      fxCtx.lineTo(s.x2, s.y2);
      fxCtx.strokeStyle = `rgba(2, 6, 23, ${s.alpha.toFixed(3)})`;
      fxCtx.stroke();
    }

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.r = Math.max(0.4, p.r + p.grow);
      p.alpha -= p.decay;

      if (p.alpha <= 0) {
        particles.splice(i, 1);
        continue;
      }

      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      fxCtx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
      fxCtx.fill();
    }

    if (!overlay.classList.contains('is-hidden') || particles.length > 0 || skidMarks.length > 0) {
      fxFrameId = requestAnimationFrame(stepFx);
    } else {
      fxFrameId = null;
    }
  }

  function ensureFxLoop() {
    if (!fxFrameId && fxCtx) {
      lastFxTime = performance.now();
      fxFrameId = requestAnimationFrame(stepFx);
    }
  }

  function setProgress(pct) {
    const clamped = Math.max(0, Math.min(100, pct));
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

    orbitAngle = -Math.PI / 2;
    overlay.classList.remove('is-hidden', 'is-centered', 'is-robot');
    overlay.classList.add('is-driving');
    statusEl.textContent = fromTransition ? 'Loading Page' : 'Loading Portfolio';
    setProgress(0);
    ensureFxLoop();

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
      overlay.classList.add('is-robot');
      spawnTransformSparks();

      setTimeout(() => {
        if (isNavigating) return;
        overlay.classList.add('is-hidden');
      }, 860);
    }, 260);
  }

  function navigateWithTransformer(targetUrl) {
    if (!targetUrl || isNavigating) return;
    isNavigating = true;
    sessionStorage.setItem(TRANSITION_KEY, '1');

    overlay.classList.remove('is-hidden', 'is-driving');
    overlay.classList.add('is-centered', 'is-robot');
    statusEl.textContent = '';
    if (percentEl) percentEl.textContent = '';
    ensureFxLoop();

    requestAnimationFrame(() => {
      setTimeout(() => {
        overlay.classList.remove('is-robot');
        spawnTransformSparks();
        statusEl.textContent = 'Loading Next Page';

        setTimeout(() => {
          orbitAngle = -Math.PI / 2;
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
