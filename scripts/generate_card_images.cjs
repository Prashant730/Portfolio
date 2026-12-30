const fs = require("fs");
const path = require("path");

const photoPath = path.join(__dirname, "../public/prashant_photo.jpg");
const photoBuf = fs.readFileSync(photoPath);
const photoB64 = "data:image/jpeg;base64," + photoBuf.toString("base64");

// Clean, Elegant Front Face
const frontSvg = `<svg width="700" height="1000" viewBox="0 0 700 1000" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgFront" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080c18"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#050811"/>
    </linearGradient>
    <linearGradient id="accentGlow" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ff3b69"/>
      <stop offset="50%" stop-color="#8b5cf6"/>
      <stop offset="100%" stop-color="#00f0ff"/>
    </linearGradient>
    <clipPath id="frontPhotoClip">
      <rect x="70" y="110" width="560" height="640" rx="36"/>
    </clipPath>
  </defs>

  <!-- Card Body -->
  <rect width="700" height="1000" rx="44" fill="url(#bgFront)" stroke="rgba(255,255,255,0.2)" stroke-width="4"/>

  <!-- Top Accent Bar -->
  <rect x="0" y="0" width="700" height="85" rx="44" fill="url(#accentGlow)" opacity="0.95"/>
  <rect x="0" y="50" width="700" height="35" fill="url(#accentGlow)" opacity="0.95"/>
  <text x="350" y="52" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="4">DEVELOPER PASS</text>

  <!-- Clip Slot -->
  <rect x="285" y="18" width="130" height="20" rx="10" fill="#050811" stroke="rgba(255,255,255,0.4)" stroke-width="2.5"/>

  <!-- Photo Outer Glow Border -->
  <rect x="64" y="104" width="572" height="652" rx="40" fill="none" stroke="url(#accentGlow)" stroke-width="5"/>

  <!-- Photo Image -->
  <image href="${photoB64}" x="70" y="110" width="560" height="640" preserveAspectRatio="xMidYMid slice" clip-path="url(#frontPhotoClip)"/>

  <!-- Name & Title Area -->
  <text x="350" y="830" font-family="system-ui, -apple-system, sans-serif" font-size="44" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="1">PRASHANT KUMAR</text>
  <text x="350" y="875" font-family="system-ui, -apple-system, sans-serif" font-size="22" font-weight="700" fill="#ff3b69" text-anchor="middle" letter-spacing="3">FULL-STACK DEVELOPER</text>
  <text x="350" y="915" font-family="monospace" font-size="16" fill="#00f0ff" text-anchor="middle">Lovely Professional University</text>

  <!-- Bottom Accent Stripe -->
  <rect x="150" y="955" width="400" height="4" rx="2" fill="url(#accentGlow)"/>
</svg>`;

// Clean, Elegant Back Face
const backSvg = `<svg width="700" height="1000" viewBox="0 0 700 1000" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bgBack" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#080c18"/>
      <stop offset="50%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#050811"/>
    </linearGradient>
    <linearGradient id="accentGlowBack" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#00f0ff"/>
      <stop offset="50%" stop-color="#8b5cf6"/>
      <stop offset="100%" stop-color="#ff3b69"/>
    </linearGradient>
    <clipPath id="circlePhotoBack">
      <circle cx="350" cy="240" r="120"/>
    </clipPath>
  </defs>

  <!-- Card Body -->
  <rect width="700" height="1000" rx="44" fill="url(#bgBack)" stroke="rgba(255,255,255,0.2)" stroke-width="4"/>

  <!-- Clip Slot -->
  <rect x="285" y="18" width="130" height="20" rx="10" fill="#050811" stroke="rgba(255,255,255,0.4)" stroke-width="2.5"/>

  <!-- Circular Photo with Glowing Ring -->
  <circle cx="350" cy="240" r="128" fill="none" stroke="url(#accentGlowBack)" stroke-width="6"/>
  <image href="${photoB64}" x="220" y="110" width="260" height="260" preserveAspectRatio="xMidYMid slice" clip-path="url(#circlePhotoBack)"/>

  <!-- Name & Title -->
  <text x="350" y="415" font-family="system-ui, -apple-system, sans-serif" font-size="38" font-weight="900" fill="#ffffff" text-anchor="middle">PRASHANT KUMAR</text>
  <text x="350" y="455" font-family="system-ui, -apple-system, sans-serif" font-size="20" font-weight="700" fill="#00f0ff" text-anchor="middle" letter-spacing="2">FULL-STACK DEVELOPER</text>

  <!-- Info Container Box -->
  <rect x="50" y="500" width="600" height="380" rx="28" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.12)" stroke-width="2"/>
  
  <g transform="translate(90, 560)">
    <text x="0" y="0" font-family="monospace" font-size="16" font-weight="bold" fill="#ff3b69">EMAIL:</text>
    <text x="140" y="0" font-family="monospace" font-size="16" fill="#f1f5f9">pk1819544@gmail.com</text>

    <text x="0" y="60" font-family="monospace" font-size="16" font-weight="bold" fill="#10b981">PHONE:</text>
    <text x="140" y="60" font-family="monospace" font-size="16" fill="#f1f5f9">+91-8264001306</text>

    <text x="0" y="120" font-family="monospace" font-size="16" font-weight="bold" fill="#00f0ff">GITHUB:</text>
    <text x="140" y="120" font-family="monospace" font-size="16" fill="#f1f5f9">github.com/Prashant730</text>

    <text x="0" y="180" font-family="monospace" font-size="16" font-weight="bold" fill="#c084fc">LINKEDIN:</text>
    <text x="140" y="180" font-family="monospace" font-size="16" fill="#f1f5f9">prashant-kumar-r13</text>

    <text x="0" y="240" font-family="monospace" font-size="16" font-weight="bold" fill="#f59e0b">EDUCATION:</text>
    <text x="140" y="240" font-family="monospace" font-size="16" fill="#f1f5f9">Lovely Professional University</text>
  </g>

  <!-- Bottom Accent Stripe -->
  <rect x="150" y="935" width="400" height="4" rx="2" fill="url(#accentGlowBack)"/>
</svg>`;

const outDir = path.join(__dirname, "../public");
fs.writeFileSync(path.join(outDir, "id_card_front.svg"), frontSvg);
fs.writeFileSync(path.join(outDir, "id_card_back.svg"), backSvg);

console.log("Successfully generated clean, large ID card SVGs!");
