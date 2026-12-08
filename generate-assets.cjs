const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const ASSETS_DIR = path.join(__dirname, 'public', 'assets');
if (!fs.existsSync(ASSETS_DIR)) {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

// Helper to render SVG to PNG with sharp
async function svgToPng(filename, svgString, width, height) {
  const filePath = path.join(ASSETS_DIR, filename);
  try {
    const buffer = Buffer.from(svgString);
    await sharp(buffer)
      .resize(width, height)
      .png()
      .toFile(filePath);
    console.log(`✓ Generated ${filename}`);
  } catch (err) {
    console.error(`Error generating ${filename}:`, err);
  }
}

async function generateAll() {
  console.log('Generating premium Baby Boss Lite Blue assets...');

  // 1. Texture: baby_background_texture.png (Seamless soft linen woven grain with light pastel blue undertone)
  const textureSvg = `
  <svg width="800" height="800" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="gradBg" cx="50%" cy="50%" r="70%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="60%" stop-color="#f2f9ff"/>
        <stop offset="100%" stop-color="#e3f2fd"/>
      </radialGradient>
      <pattern id="linen" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M0 6 L24 6 M0 18 L24 18 M6 0 L6 24 M18 0 L18 24" stroke="#d4eafb" stroke-width="0.75" opacity="0.45"/>
        <circle cx="12" cy="12" r="1.5" fill="#bae0fd" opacity="0.4"/>
      </pattern>
      <pattern id="softDots" width="40" height="40" patternUnits="userSpaceOnUse">
        <circle cx="20" cy="20" r="1.8" fill="#90caf9" opacity="0.25"/>
      </pattern>
    </defs>
    <rect width="800" height="800" fill="url(#gradBg)"/>
    <rect width="800" height="800" fill="url(#linen)"/>
    <rect width="800" height="800" fill="url(#softDots)"/>
  </svg>`;
  await svgToPng('baby_background_texture.png', textureSvg, 800, 800);

  // 2. baby_blue_bunting.png (Hanging baby blue bunting flags)
  const buntingSvg = `
  <svg width="900" height="220" viewBox="0 0 900 220" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="shadow" x="-5%" y="-5%" width="110%" height="120%">
        <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#0284c7" flood-opacity="0.15"/>
      </filter>
      <pattern id="buntingDots" width="12" height="12" patternUnits="userSpaceOnUse">
        <circle cx="6" cy="6" r="1.5" fill="#ffffff" opacity="0.8"/>
      </pattern>
      <pattern id="buntingStripes" width="10" height="10" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
        <line x1="0" y1="0" x2="0" y2="10" stroke="#ffffff" stroke-width="3" opacity="0.7"/>
      </pattern>
    </defs>
    <!-- Curved string -->
    <path d="M 0,25 Q 225,55 450,30 Q 675,55 900,25" fill="none" stroke="#60a5fa" stroke-width="2.5" stroke-dasharray="6,3"/>
    
    <!-- Flags -->
    <!-- Flag 1 -->
    <g filter="url(#shadow)">
      <polygon points="40,30 110,36 75,130" fill="#38bdf8"/>
      <polygon points="40,30 110,36 75,130" fill="url(#buntingDots)"/>
      <polygon points="45,33 105,38 75,124" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3,2"/>
    </g>
    <!-- Flag 2 -->
    <g filter="url(#shadow)">
      <polygon points="120,37 190,44 155,142" fill="#bae6fd"/>
      <polygon points="120,37 190,44 155,142" fill="url(#buntingStripes)"/>
      <polygon points="125,40 185,46 155,136" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3,2" opacity="0.6"/>
    </g>
    <!-- Flag 3 -->
    <g filter="url(#shadow)">
      <polygon points="200,45 270,50 235,150" fill="#0284c7"/>
      <polygon points="200,45 270,50 235,150" fill="url(#buntingDots)"/>
      <polygon points="205,47 265,52 235,144" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3,2"/>
    </g>
    <!-- Flag 4 -->
    <g filter="url(#shadow)">
      <polygon points="280,50 350,47 315,148" fill="#7dd3fc"/>
      <polygon points="280,50 350,47 315,148" fill="url(#buntingStripes)"/>
      <polygon points="285,52 345,49 315,142" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3,2"/>
    </g>
    <!-- Flag 5 (Center) -->
    <g filter="url(#shadow)">
      <polygon points="360,46 430,37 395,145" fill="#0369a1"/>
      <polygon points="360,46 430,37 395,145" fill="url(#buntingDots)"/>
      <text x="395" y="85" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="22" fill="#ffffff">★</text>
    </g>
    <!-- Flag 6 -->
    <g filter="url(#shadow)">
      <polygon points="440,36 510,42 475,143" fill="#38bdf8"/>
      <polygon points="440,36 510,42 475,143" fill="url(#buntingStripes)"/>
      <polygon points="445,38 505,44 475,137" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3,2"/>
    </g>
    <!-- Flag 7 -->
    <g filter="url(#shadow)">
      <polygon points="520,43 590,49 555,148" fill="#bae6fd"/>
      <polygon points="520,43 590,49 555,148" fill="url(#buntingDots)"/>
      <polygon points="525,45 585,51 555,142" fill="none" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="3,2" opacity="0.6"/>
    </g>
    <!-- Flag 8 -->
    <g filter="url(#shadow)">
      <polygon points="600,50 670,47 635,148" fill="#0284c7"/>
      <polygon points="600,50 670,47 635,148" fill="url(#buntingStripes)"/>
      <polygon points="605,52 665,49 635,142" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3,2"/>
    </g>
    <!-- Flag 9 -->
    <g filter="url(#shadow)">
      <polygon points="680,46 750,38 715,140" fill="#7dd3fc"/>
      <polygon points="680,46 750,38 715,140" fill="url(#buntingDots)"/>
      <polygon points="685,48 745,40 715,134" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3,2"/>
    </g>
    <!-- Flag 10 -->
    <g filter="url(#shadow)">
      <polygon points="760,37 830,28 795,128" fill="#38bdf8"/>
      <polygon points="760,37 830,28 795,128" fill="url(#buntingStripes)"/>
    </g>
  </svg>`;
  await svgToPng('baby_blue_bunting.png', buntingSvg, 900, 220);

  // 3. teddy_balloon.png (Hot air balloon with baby teddy bear)
  const teddyBalloonSvg = `
  <svg width="450" height="580" viewBox="0 0 450 580" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="baloonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#bae6fd"/>
        <stop offset="50%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
      <linearGradient id="basketGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#e2cfad"/>
        <stop offset="100%" stop-color="#c4a57b"/>
      </linearGradient>
      <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="8" result="blur"/>
        <feComposite in="SourceGraphic" in2="blur" operator="over"/>
      </filter>
    </defs>
    <!-- Balloon body -->
    <g transform="translate(225, 190)">
      <!-- Main balloon -->
      <path d="M 0,-170 C 110,-170 170,-90 150,20 C 135,100 50,150 0,165 C -50,150 -135,100 -150,20 C -170,-90 -110,-170 0,-170 Z" fill="url(#baloonGrad)"/>
      <!-- Balloon stripes -->
      <path d="M 0,-170 C 45,-170 65,-90 55,20 C 45,95 20,145 0,165 C -20,145 -45,95 -55,20 C -65,-90 -45,-170 0,-170 Z" fill="#ffffff" opacity="0.85"/>
      <path d="M 0,-170 C 15,-170 25,-90 20,20 C 15,95 8,145 0,165 C -8,145 -15,95 -20,20 C -25,-90 -15,-170 0,-170 Z" fill="#38bdf8"/>
      
      <!-- Mini bunting on balloon -->
      <path d="M -90,0 Q 0,40 90,0" fill="none" stroke="#ffffff" stroke-width="2"/>
      <polygon points="-70,5 -50,5 -60,25" fill="#fef08a"/>
      <polygon points="-40,14 -20,14 -30,34" fill="#67e8f9"/>
      <polygon points="-10,19 10,19 0,40" fill="#38bdf8"/>
      <polygon points="20,14 40,14 30,34" fill="#fef08a"/>
      <polygon points="50,5 70,5 60,25" fill="#67e8f9"/>

      <!-- Golden stars on balloon -->
      <text x="-70" y="-60" font-size="20" fill="#fef08a">★</text>
      <text x="60" y="-70" font-size="24" fill="#fef08a">★</text>
      <text x="0" y="-90" font-size="30" fill="#fef08a" text-anchor="middle">★</text>
      
      <!-- Highlight -->
      <ellipse cx="-60" cy="-80" rx="35" ry="55" fill="#ffffff" opacity="0.35" transform="rotate(-20, -60, -80)"/>
    </g>

    <!-- Ropes -->
    <line x1="160" y1="340" x2="185" y2="440" stroke="#b45309" stroke-width="2.5"/>
    <line x1="290" y1="340" x2="265" y2="440" stroke="#b45309" stroke-width="2.5"/>
    <line x1="200" y1="350" x2="205" y2="440" stroke="#b45309" stroke-width="2"/>
    <line x1="250" y1="350" x2="245" y2="440" stroke="#b45309" stroke-width="2"/>

    <!-- Teddy inside basket -->
    <!-- Teddy ears -->
    <circle cx="200" cy="405" r="16" fill="#c49a6c"/>
    <circle cx="200" cy="405" r="9" fill="#f8d7da"/>
    <circle cx="250" cy="405" r="16" fill="#c49a6c"/>
    <circle cx="250" cy="405" r="9" fill="#f8d7da"/>
    <!-- Teddy head -->
    <ellipse cx="225" cy="420" rx="32" ry="28" fill="#dcb386"/>
    <!-- Snout -->
    <ellipse cx="225" cy="428" rx="14" ry="11" fill="#fff5eb"/>
    <ellipse cx="225" cy="423" rx="5" ry="3.5" fill="#4a2c11"/>
    <!-- Smile -->
    <path d="M 221,430 Q 225,434 229,430" fill="none" stroke="#4a2c11" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Eyes -->
    <circle cx="213" cy="417" r="3.5" fill="#2d1a04"/>
    <circle cx="214" cy="415" r="1.2" fill="#ffffff"/>
    <circle cx="237" cy="417" r="3.5" fill="#2d1a04"/>
    <circle cx="238" cy="415" r="1.2" fill="#ffffff"/>
    <!-- Rosy cheeks -->
    <ellipse cx="206" cy="426" rx="5" ry="3" fill="#f87171" opacity="0.45"/>
    <ellipse cx="244" cy="426" rx="5" ry="3" fill="#f87171" opacity="0.45"/>
    <!-- Cute Blue Bow Tie -->
    <polygon points="215,442 225,446 215,450" fill="#0284c7"/>
    <polygon points="235,442 225,446 235,450" fill="#0284c7"/>
    <circle cx="225" cy="446" r="3" fill="#38bdf8"/>
    <!-- Waving Little Paw -->
    <ellipse cx="265" cy="425" rx="8" ry="11" fill="#dcb386" transform="rotate(30, 265, 425)"/>
    <ellipse cx="185" cy="445" rx="8" ry="7" fill="#dcb386"/>

    <!-- Basket -->
    <rect x="180" y="440" width="90" height="65" rx="10" fill="url(#basketGrad)"/>
    <!-- Woven lines -->
    <line x1="180" y1="460" x2="270" y2="460" stroke="#a07d50" stroke-width="2"/>
    <line x1="180" y1="480" x2="270" y2="480" stroke="#a07d50" stroke-width="2"/>
    <line x1="202" y1="440" x2="202" y2="505" stroke="#a07d50" stroke-width="2"/>
    <line x1="225" y1="440" x2="225" y2="505" stroke="#a07d50" stroke-width="2"/>
    <line x1="248" y1="440" x2="248" y2="505" stroke="#a07d50" stroke-width="2"/>
    <!-- Hanging Sandbags -->
    <circle cx="178" cy="470" r="7" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5"/>
    <circle cx="272" cy="470" r="7" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5"/>
  </svg>`;
  await svgToPng('teddy_balloon.png', teddyBalloonSvg, 450, 580);

  // 4. baby_elephant.png
  const elephantSvg = `
  <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="eleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e0f2fe"/>
        <stop offset="60%" stop-color="#bae6fd"/>
        <stop offset="100%" stop-color="#7dd3fc"/>
      </linearGradient>
    </defs>
    <!-- Balloon string & star held by trunk -->
    <path d="M 160,190 C 130,140 110,90 100,50" fill="none" stroke="#38bdf8" stroke-width="2"/>
    <g transform="translate(95, 45)">
      <polygon points="0,-25 7,-7 25,-7 11,5 16,23 0,13 -16,23 -11,5 -25,-7 -7,-7" fill="#facc15" stroke="#eab308" stroke-width="1.5"/>
      <circle cx="0" cy="0" r="3" fill="#ffffff"/>
    </g>
    <!-- Elephant body -->
    <ellipse cx="230" cy="270" rx="90" ry="75" fill="url(#eleGrad)"/>
    <!-- Feet -->
    <ellipse cx="170" cy="335" rx="28" ry="20" fill="#7dd3fc"/>
    <ellipse cx="230" cy="340" rx="28" ry="20" fill="#7dd3fc"/>
    <ellipse cx="290" cy="335" rx="26" ry="18" fill="#7dd3fc"/>
    <!-- Toenails -->
    <circle cx="160" cy="342" r="4" fill="#ffffff"/>
    <circle cx="170" cy="345" r="4.5" fill="#ffffff"/>
    <circle cx="180" cy="342" r="4" fill="#ffffff"/>
    <!-- Big cute ear back -->
    <ellipse cx="280" cy="180" rx="45" ry="55" fill="#93c5fd" transform="rotate(15, 280, 180)"/>
    <!-- Elephant head -->
    <circle cx="210" cy="190" r="70" fill="url(#eleGrad)"/>
    <!-- Front ear -->
    <ellipse cx="270" cy="190" rx="42" ry="52" fill="#7dd3fc" transform="rotate(10, 270, 190)"/>
    <ellipse cx="270" cy="190" rx="30" ry="40" fill="#fbcfe8" opacity="0.65" transform="rotate(10, 270, 190)"/>
    <!-- Trunk curling up -->
    <path d="M 165,210 C 150,225 140,250 160,265 C 180,270 190,240 170,210 C 165,195 160,185 160,180" fill="none" stroke="#7dd3fc" stroke-width="22" stroke-linecap="round"/>
    <!-- Cute eye -->
    <circle cx="195" cy="175" r="8" fill="#1e293b"/>
    <circle cx="197" cy="172" r="2.8" fill="#ffffff"/>
    <circle cx="192" cy="178" r="1.5" fill="#ffffff"/>
    <!-- Eyelashes -->
    <path d="M 190,165 L 186,160 M 195,164 L 195,158 M 200,165 L 204,160" stroke="#1e293b" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Rosy cheek -->
    <ellipse cx="210" cy="195" rx="10" ry="7" fill="#f43f5e" opacity="0.35"/>
    <!-- Little blue crown -->
    <polygon points="190,125 200,135 210,120 220,135 230,125 228,142 192,142" fill="#fbbf24"/>
    <circle cx="190" cy="123" r="3" fill="#38bdf8"/>
    <circle cx="210" cy="118" r="3" fill="#38bdf8"/>
    <circle cx="230" cy="123" r="3" fill="#38bdf8"/>
  </svg>`;
  await svgToPng('baby_elephant.png', elephantSvg, 400, 400);

  // 5. baby_giraffe.png
  const giraffeSvg = `
  <svg width="400" height="450" viewBox="0 0 400 450" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="girGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="100%" stop-color="#fde047"/>
      </linearGradient>
    </defs>
    <!-- Body -->
    <ellipse cx="210" cy="340" rx="80" ry="65" fill="url(#girGrad)"/>
    <!-- Spots on body -->
    <circle cx="180" cy="325" r="14" fill="#f59e0b" opacity="0.7"/>
    <circle cx="235" cy="320" r="16" fill="#f59e0b" opacity="0.7"/>
    <circle cx="205" cy="360" r="12" fill="#f59e0b" opacity="0.7"/>
    <!-- Legs -->
    <rect x="160" y="380" width="18" height="50" rx="9" fill="url(#girGrad)"/>
    <rect x="235" y="380" width="18" height="50" rx="9" fill="url(#girGrad)"/>
    <ellipse cx="169" cy="430" rx="11" ry="6" fill="#b45309"/>
    <ellipse cx="244" cy="430" rx="11" ry="6" fill="#b45309"/>
    <!-- Long cute neck -->
    <path d="M 185,300 L 195,150 L 225,150 L 235,300 Z" fill="url(#girGrad)"/>
    <!-- Spots on neck -->
    <ellipse cx="210" cy="190" rx="9" ry="12" fill="#f59e0b" opacity="0.7"/>
    <ellipse cx="205" cy="240" rx="10" ry="14" fill="#f59e0b" opacity="0.7"/>
    <!-- Cute Blue Bow Tie on neck -->
    <polygon points="190,265 210,272 190,280" fill="#0284c7"/>
    <polygon points="230,265 210,272 230,280" fill="#0284c7"/>
    <circle cx="210" cy="272" r="4" fill="#38bdf8"/>
    <!-- Horns / Ossicones -->
    <line x1="195" y1="95" x2="190" y2="70" stroke="#ca8a04" stroke-width="5" stroke-linecap="round"/>
    <circle cx="189" cy="67" r="7" fill="#b45309"/>
    <line x1="225" y1="95" x2="230" y2="70" stroke="#ca8a04" stroke-width="5" stroke-linecap="round"/>
    <circle cx="231" cy="67" r="7" fill="#b45309"/>
    <!-- Ears -->
    <ellipse cx="165" cy="98" rx="20" ry="10" fill="url(#girGrad)" transform="rotate(-30, 165, 98)"/>
    <ellipse cx="165" cy="98" rx="12" ry="6" fill="#fbcfe8" transform="rotate(-30, 165, 98)"/>
    <ellipse cx="255" cy="98" rx="20" ry="10" fill="url(#girGrad)" transform="rotate(30, 255, 98)"/>
    <ellipse cx="255" cy="98" rx="12" ry="6" fill="#fbcfe8" transform="rotate(30, 255, 98)"/>
    <!-- Head -->
    <ellipse cx="210" cy="115" rx="42" ry="36" fill="url(#girGrad)"/>
    <!-- Snout -->
    <ellipse cx="210" cy="132" rx="24" ry="18" fill="#fef9c3"/>
    <ellipse cx="202" cy="128" rx="3" ry="2.5" fill="#78350f"/>
    <ellipse cx="218" cy="128" rx="3" ry="2.5" fill="#78350f"/>
    <!-- Smile -->
    <path d="M 205,136 Q 210,140 215,136" fill="none" stroke="#78350f" stroke-width="2" stroke-linecap="round"/>
    <!-- Eyes -->
    <circle cx="193" cy="108" r="6" fill="#1e293b"/>
    <circle cx="195" cy="106" r="2.2" fill="#ffffff"/>
    <circle cx="227" cy="108" r="6" fill="#1e293b"/>
    <circle cx="229" cy="106" r="2.2" fill="#ffffff"/>
    <!-- Cheeks -->
    <circle cx="180" cy="122" r="6" fill="#f43f5e" opacity="0.4"/>
    <circle cx="240" cy="122" r="6" fill="#f43f5e" opacity="0.4"/>
  </svg>`;
  await svgToPng('baby_giraffe.png', giraffeSvg, 400, 450);

  // 6. baby_lion.png
  const lionSvg = `
  <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="maneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fdba74"/>
        <stop offset="100%" stop-color="#ea580c"/>
      </linearGradient>
      <linearGradient id="lionBody" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="100%" stop-color="#fde047"/>
      </linearGradient>
    </defs>
    <!-- Fluffy Mane petals -->
    <g transform="translate(200, 180)">
      ${Array.from({ length: 12 }).map((_, i) => {
        const deg = i * 30;
        return `<circle cx="${Math.cos(deg * Math.PI / 180) * 85}" cy="${Math.sin(deg * Math.PI / 180) * 85}" r="32" fill="#fed7aa"/>
                <circle cx="${Math.cos(deg * Math.PI / 180) * 85}" cy="${Math.sin(deg * Math.PI / 180) * 85}" r="26" fill="#fb923c" opacity="0.7"/>`;
      }).join('')}
    </g>
    <!-- Body -->
    <ellipse cx="200" cy="290" rx="65" ry="60" fill="url(#lionBody)"/>
    <ellipse cx="200" cy="295" rx="40" ry="38" fill="#fef9c3"/>
    <!-- Feet -->
    <ellipse cx="160" cy="340" rx="22" ry="16" fill="url(#lionBody)"/>
    <ellipse cx="240" cy="340" rx="22" ry="16" fill="url(#lionBody)"/>
    <circle cx="152" cy="342" r="3.5" fill="#ea580c"/>
    <circle cx="160" cy="344" r="3.5" fill="#ea580c"/>
    <circle cx="168" cy="342" r="3.5" fill="#ea580c"/>
    <circle cx="232" cy="342" r="3.5" fill="#ea580c"/>
    <circle cx="240" cy="344" r="3.5" fill="#ea580c"/>
    <circle cx="248" cy="342" r="3.5" fill="#ea580c"/>
    <!-- Ears -->
    <circle cx="140" cy="120" r="24" fill="url(#lionBody)"/>
    <circle cx="140" cy="120" r="14" fill="#fbcfe8"/>
    <circle cx="260" cy="120" r="24" fill="url(#lionBody)"/>
    <circle cx="260" cy="120" r="14" fill="#fbcfe8"/>
    <!-- Head -->
    <circle cx="200" cy="180" r="75" fill="url(#lionBody)"/>
    <!-- Golden King Crown -->
    <polygon points="175,105 187,118 200,95 213,118 225,105 222,126 178,126" fill="#facc15" stroke="#eab308" stroke-width="2"/>
    <circle cx="200" cy="94" r="3.5" fill="#38bdf8"/>
    <!-- Snout -->
    <ellipse cx="200" cy="195" rx="28" ry="20" fill="#ffffff"/>
    <path d="M 192,185 L 208,185 L 200,195 Z" fill="#7c2d12"/>
    <path d="M 200,195 L 200,203" stroke="#7c2d12" stroke-width="2"/>
    <path d="M 193,203 Q 200,208 207,203" fill="none" stroke="#7c2d12" stroke-width="2" stroke-linecap="round"/>
    <!-- Eyes -->
    <circle cx="178" cy="165" r="7" fill="#1e293b"/>
    <circle cx="180" cy="163" r="2.5" fill="#ffffff"/>
    <circle cx="222" cy="165" r="7" fill="#1e293b"/>
    <circle cx="224" cy="163" r="2.5" fill="#ffffff"/>
    <!-- Cheeks -->
    <circle cx="160" cy="188" r="8" fill="#f43f5e" opacity="0.4"/>
    <circle cx="240" cy="188" r="8" fill="#f43f5e" opacity="0.4"/>
    <!-- Blue neck bow -->
    <polygon points="185,250 200,256 185,262" fill="#0284c7"/>
    <polygon points="215,250 200,256 215,262" fill="#0284c7"/>
    <circle cx="200" cy="256" r="3.5" fill="#38bdf8"/>
  </svg>`;
  await svgToPng('baby_lion.png', lionSvg, 400, 400);

  // 7. baby_bear.png (Teddy bear sitting with baby block)
  const bearSvg = `
  <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bearFur" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e2c499"/>
        <stop offset="100%" stop-color="#c69f68"/>
      </linearGradient>
    </defs>
    <!-- Ears -->
    <circle cx="140" cy="120" r="26" fill="url(#bearFur)"/>
    <circle cx="140" cy="120" r="14" fill="#fbcfe8"/>
    <circle cx="260" cy="120" r="26" fill="url(#bearFur)"/>
    <circle cx="260" cy="120" r="14" fill="#fbcfe8"/>
    <!-- Body -->
    <ellipse cx="200" cy="275" rx="75" ry="70" fill="url(#bearFur)"/>
    <ellipse cx="200" cy="280" rx="46" ry="44" fill="#fbf0de"/>
    <!-- Feet -->
    <ellipse cx="145" cy="335" rx="30" ry="22" fill="url(#bearFur)"/>
    <ellipse cx="145" cy="335" rx="20" ry="14" fill="#fbf0de"/>
    <ellipse cx="255" cy="335" rx="30" ry="22" fill="url(#bearFur)"/>
    <ellipse cx="255" cy="335" rx="20" ry="14" fill="#fbf0de"/>
    <!-- Paws holding block -->
    <circle cx="150" cy="260" r="18" fill="url(#bearFur)"/>
    <circle cx="250" cy="260" r="18" fill="url(#bearFur)"/>
    <!-- Toy Block in front -->
    <g transform="translate(175, 235)">
      <rect x="0" y="0" width="50" height="50" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
      <rect x="5" y="5" width="40" height="40" rx="5" fill="#bae6fd" opacity="0.6"/>
      <text x="25" y="36" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="bold" font-size="28" fill="#0369a1">B</text>
    </g>
    <!-- Head -->
    <circle cx="200" cy="170" r="70" fill="url(#bearFur)"/>
    <!-- Snout -->
    <ellipse cx="200" cy="188" rx="26" ry="20" fill="#fff5eb"/>
    <ellipse cx="200" cy="180" rx="9" ry="6" fill="#451a03"/>
    <path d="M 200,186 L 200,195 M 194,195 Q 200,200 206,195" fill="none" stroke="#451a03" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Eyes -->
    <circle cx="178" cy="158" r="6.5" fill="#1e293b"/>
    <circle cx="180" cy="156" r="2.2" fill="#ffffff"/>
    <circle cx="222" cy="158" r="6.5" fill="#1e293b"/>
    <circle cx="224" cy="156" r="2.2" fill="#ffffff"/>
    <!-- Cheeks -->
    <circle cx="160" cy="180" r="8" fill="#f43f5e" opacity="0.4"/>
    <circle cx="240" cy="180" r="8" fill="#f43f5e" opacity="0.4"/>
    <!-- Blue bib with 1 -->
    <path d="M 180,225 Q 200,245 220,225" fill="none" stroke="#0284c7" stroke-width="3"/>
  </svg>`;
  await svgToPng('baby_bear.png', bearSvg, 400, 400);

  // 8. baby_rabbit.png
  const rabbitSvg = `
  <svg width="400" height="420" viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bunnyFur" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#e2e8f0"/>
      </linearGradient>
    </defs>
    <!-- Ears -->
    <ellipse cx="160" cy="85" rx="18" ry="65" fill="url(#bunnyFur)" transform="rotate(-12, 160, 85)"/>
    <ellipse cx="160" cy="85" rx="10" ry="50" fill="#fbcfe8" transform="rotate(-12, 160, 85)"/>
    <ellipse cx="240" cy="85" rx="18" ry="65" fill="url(#bunnyFur)" transform="rotate(12, 240, 85)"/>
    <ellipse cx="240" cy="85" rx="10" ry="50" fill="#fbcfe8" transform="rotate(12, 240, 85)"/>
    <!-- Body -->
    <ellipse cx="200" cy="285" rx="68" ry="65" fill="url(#bunnyFur)"/>
    <ellipse cx="200" cy="290" rx="42" ry="42" fill="#ffffff"/>
    <!-- Feet -->
    <ellipse cx="150" cy="345" rx="26" ry="16" fill="url(#bunnyFur)"/>
    <ellipse cx="250" cy="345" rx="26" ry="16" fill="url(#bunnyFur)"/>
    <ellipse cx="150" cy="345" rx="16" ry="10" fill="#fbcfe8" opacity="0.6"/>
    <ellipse cx="250" cy="345" rx="16" ry="10" fill="#fbcfe8" opacity="0.6"/>
    <!-- Little paws -->
    <circle cx="160" cy="255" r="14" fill="url(#bunnyFur)"/>
    <circle cx="240" cy="255" r="14" fill="url(#bunnyFur)"/>
    <!-- Holding small flower -->
    <circle cx="200" cy="250" r="6" fill="#facc15"/>
    <circle cx="194" cy="246" r="5" fill="#7dd3fc"/>
    <circle cx="206" cy="246" r="5" fill="#7dd3fc"/>
    <circle cx="194" cy="254" r="5" fill="#7dd3fc"/>
    <circle cx="206" cy="254" r="5" fill="#7dd3fc"/>
    <!-- Head -->
    <circle cx="200" cy="180" r="65" fill="url(#bunnyFur)"/>
    <!-- Nose & mouth -->
    <polygon points="196,188 204,188 200,193" fill="#f43f5e"/>
    <path d="M 200,193 L 200,198 M 195,198 Q 200,202 205,198" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
    <!-- Eyes -->
    <circle cx="178" cy="172" r="6.5" fill="#1e293b"/>
    <circle cx="180" cy="170" r="2.2" fill="#ffffff"/>
    <circle cx="222" cy="172" r="6.5" fill="#1e293b"/>
    <circle cx="224" cy="170" r="2.2" fill="#ffffff"/>
    <!-- Rosy cheeks -->
    <circle cx="162" cy="190" r="8" fill="#f43f5e" opacity="0.35"/>
    <circle cx="238" cy="190" r="8" fill="#f43f5e" opacity="0.35"/>
    <!-- Whiskers -->
    <line x1="140" y1="190" x2="165" y2="192" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="142" y1="197" x2="165" y2="195" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="260" y1="190" x2="235" y2="192" stroke="#94a3b8" stroke-width="1.5"/>
    <line x1="258" y1="197" x2="235" y2="195" stroke="#94a3b8" stroke-width="1.5"/>
    <!-- Little blue bow on ear -->
    <polygon points="225,120 235,125 225,130" fill="#38bdf8"/>
    <polygon points="245,120 235,125 245,130" fill="#38bdf8"/>
    <circle cx="235" cy="125" r="3" fill="#0284c7"/>
  </svg>`;
  await svgToPng('baby_rabbit.png', rabbitSvg, 400, 420);

  // 9. baby_monkey.png
  const monkeySvg = `
  <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="monkFur" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#b45309"/>
        <stop offset="100%" stop-color="#78350f"/>
      </linearGradient>
    </defs>
    <!-- Curly tail -->
    <path d="M 250,300 C 320,330 350,260 320,230 C 295,205 285,250 300,260" fill="none" stroke="#78350f" stroke-width="12" stroke-linecap="round"/>
    <!-- Body -->
    <ellipse cx="200" cy="285" rx="65" ry="60" fill="url(#monkFur)"/>
    <ellipse cx="200" cy="290" rx="42" ry="40" fill="#fde68a"/>
    <!-- Feet -->
    <ellipse cx="155" cy="340" rx="24" ry="15" fill="#fde68a"/>
    <ellipse cx="245" cy="340" rx="24" ry="15" fill="#fde68a"/>
    <!-- Big Ears -->
    <circle cx="130" cy="170" r="30" fill="url(#monkFur)"/>
    <circle cx="130" cy="170" r="18" fill="#fde68a"/>
    <circle cx="270" cy="170" r="30" fill="url(#monkFur)"/>
    <circle cx="270" cy="170" r="18" fill="#fde68a"/>
    <!-- Head -->
    <circle cx="200" cy="175" r="68" fill="url(#monkFur)"/>
    <!-- Face mask -->
    <ellipse cx="182" cy="165" rx="28" ry="32" fill="#fef08a"/>
    <ellipse cx="218" cy="165" rx="28" ry="32" fill="#fef08a"/>
    <ellipse cx="200" cy="190" rx="36" ry="26" fill="#fef08a"/>
    <!-- Snout & mouth -->
    <ellipse cx="200" cy="192" rx="6" ry="4" fill="#78350f"/>
    <path d="M 192,202 Q 200,208 208,202" fill="none" stroke="#78350f" stroke-width="2.5" stroke-linecap="round"/>
    <!-- Eyes -->
    <circle cx="185" cy="162" r="6" fill="#1e293b"/>
    <circle cx="187" cy="160" r="2" fill="#ffffff"/>
    <circle cx="215" cy="162" r="6" fill="#1e293b"/>
    <circle cx="217" cy="160" r="2" fill="#ffffff"/>
    <!-- Cheeks -->
    <circle cx="168" cy="182" r="7" fill="#f43f5e" opacity="0.35"/>
    <circle cx="232" cy="182" r="7" fill="#f43f5e" opacity="0.35"/>
    <!-- Hands holding star rattle -->
    <circle cx="160" cy="255" r="15" fill="#fde68a"/>
    <circle cx="240" cy="255" r="15" fill="#fde68a"/>
    <!-- Star rattle -->
    <g transform="translate(240, 240)">
      <polygon points="0,-15 4,-4 15,-4 7,3 10,14 0,8 -10,14 -7,3 -15,-4 -4,-4" fill="#38bdf8"/>
    </g>
  </svg>`;
  await svgToPng('baby_monkey.png', monkeySvg, 400, 400);

  // 10. baby_penguin.png
  const penguinSvg = `
  <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="pengGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#334155"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <!-- Wings / flippers -->
    <ellipse cx="120" cy="230" rx="20" ry="45" fill="url(#pengGrad)" transform="rotate(25, 120, 230)"/>
    <ellipse cx="280" cy="230" rx="20" ry="45" fill="url(#pengGrad)" transform="rotate(-25, 280, 230)"/>
    <!-- Body -->
    <ellipse cx="200" cy="225" rx="85" ry="105" fill="url(#pengGrad)"/>
    <!-- White belly -->
    <ellipse cx="200" cy="245" rx="62" ry="75" fill="#ffffff"/>
    <!-- Orange feet -->
    <ellipse cx="165" cy="330" rx="24" ry="12" fill="#fb923c"/>
    <ellipse cx="235" cy="330" rx="24" ry="12" fill="#fb923c"/>
    <!-- Beak -->
    <polygon points="190,175 210,175 200,190" fill="#f97316"/>
    <!-- Eyes -->
    <circle cx="178" cy="155" r="6" fill="#0f172a"/>
    <circle cx="180" cy="153" r="2.2" fill="#ffffff"/>
    <circle cx="222" cy="155" r="6" fill="#0f172a"/>
    <circle cx="224" cy="153" r="2.2" fill="#ffffff"/>
    <!-- Rosy cheeks -->
    <circle cx="160" cy="172" r="7" fill="#f43f5e" opacity="0.35"/>
    <circle cx="240" cy="172" r="7" fill="#f43f5e" opacity="0.35"/>
    <!-- Pastel blue scarf -->
    <path d="M 140,195 Q 200,215 260,195 Q 260,210 200,225 Q 140,210 140,195 Z" fill="#38bdf8"/>
    <!-- Scarf tail -->
    <path d="M 215,210 L 235,275 L 210,270 L 200,215 Z" fill="#0284c7"/>
    <!-- Fringe on scarf -->
    <line x1="210" y1="270" x2="210" y2="280" stroke="#bae6fd" stroke-width="2"/>
    <line x1="222" y1="272" x2="222" y2="282" stroke="#bae6fd" stroke-width="2"/>
    <line x1="235" y1="275" x2="235" y2="285" stroke="#bae6fd" stroke-width="2"/>
  </svg>`;
  await svgToPng('baby_penguin.png', penguinSvg, 400, 400);

  // 11. balloon_cluster_blue.png
  const balloonBlueSvg = `
  <svg width="400" height="520" viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="bal1" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="40%" stop-color="#7dd3fc"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </radialGradient>
      <radialGradient id="bal2" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="40%" stop-color="#bae6fd"/>
        <stop offset="100%" stop-color="#38bdf8"/>
      </radialGradient>
      <radialGradient id="bal3" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="60%" stop-color="#f0f9ff"/>
        <stop offset="100%" stop-color="#bae6fd"/>
      </radialGradient>
      <radialGradient id="bal4" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="40%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#0369a1"/>
      </radialGradient>
    </defs>
    <!-- Strings -->
    <path d="M 140,210 Q 180,350 200,480" fill="none" stroke="#93c5fd" stroke-width="2"/>
    <path d="M 260,210 Q 220,350 200,480" fill="none" stroke="#93c5fd" stroke-width="2"/>
    <path d="M 200,160 Q 200,320 200,480" fill="none" stroke="#93c5fd" stroke-width="2"/>
    <path d="M 160,280 Q 185,380 200,480" fill="none" stroke="#93c5fd" stroke-width="2"/>
    <path d="M 240,280 Q 215,380 200,480" fill="none" stroke="#93c5fd" stroke-width="2"/>
    <!-- Big Ribbon Bow at bottom -->
    <g transform="translate(200, 480)">
      <path d="M -35,-15 Q -60,-35 -70,-10 Q -65,15 -35,5 Z" fill="#0284c7"/>
      <path d="M 35,-15 Q 60,-35 70,-10 Q 65,15 35,5 Z" fill="#0284c7"/>
      <circle cx="0" cy="-5" r="10" fill="#38bdf8"/>
      <path d="M -10,0 Q -25,30 -20,50" fill="none" stroke="#0284c7" stroke-width="4"/>
      <path d="M 10,0 Q 25,30 20,50" fill="none" stroke="#0284c7" stroke-width="4"/>
    </g>
    <!-- Balloons -->
    <!-- Balloon back left -->
    <g transform="translate(140, 180)">
      <ellipse cx="0" cy="0" rx="60" ry="72" fill="url(#bal1)"/>
      <polygon points="-6,70 6,70 0,78" fill="#0284c7"/>
      <ellipse cx="-22" cy="-25" rx="14" ry="24" fill="#ffffff" opacity="0.6" transform="rotate(-30, -22, -25)"/>
    </g>
    <!-- Balloon back right -->
    <g transform="translate(260, 180)">
      <ellipse cx="0" cy="0" rx="58" ry="70" fill="url(#bal2)"/>
      <polygon points="-6,68 6,68 0,76" fill="#38bdf8"/>
      <ellipse cx="-20" cy="-22" rx="12" ry="22" fill="#ffffff" opacity="0.6" transform="rotate(-30, -20, -22)"/>
    </g>
    <!-- Balloon center top -->
    <g transform="translate(200, 120)">
      <ellipse cx="0" cy="0" rx="65" ry="78" fill="url(#bal3)"/>
      <polygon points="-6,76 6,76 0,84" fill="#7dd3fc"/>
      <ellipse cx="-24" cy="-28" rx="15" ry="26" fill="#ffffff" opacity="0.75" transform="rotate(-30, -24, -28)"/>
      <text x="0" y="8" font-family="'Baloo 2', Arial, sans-serif" font-weight="bold" font-size="32" fill="#0284c7" text-anchor="middle">1</text>
    </g>
    <!-- Balloon front left -->
    <g transform="translate(160, 250)">
      <ellipse cx="0" cy="0" rx="55" ry="66" fill="url(#bal4)"/>
      <polygon points="-6,64 6,64 0,72" fill="#0369a1"/>
      <ellipse cx="-18" cy="-20" rx="12" ry="20" fill="#ffffff" opacity="0.6" transform="rotate(-30, -18, -20)"/>
    </g>
    <!-- Balloon front right -->
    <g transform="translate(240, 250)">
      <ellipse cx="0" cy="0" rx="54" ry="65" fill="url(#bal1)"/>
      <polygon points="-6,63 6,63 0,71" fill="#0284c7"/>
      <ellipse cx="-18" cy="-20" rx="12" ry="20" fill="#ffffff" opacity="0.6" transform="rotate(-30, -18, -20)"/>
    </g>
  </svg>`;
  await svgToPng('balloon_cluster_blue.png', balloonBlueSvg, 400, 520);

  // 12. balloon_cluster_sage.png
  const balloonSageSvg = `
  <svg width="400" height="520" viewBox="0 0 400 520" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="sage1" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="40%" stop-color="#bbf7d0"/>
        <stop offset="100%" stop-color="#4ade80"/>
      </radialGradient>
      <radialGradient id="sage2" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="40%" stop-color="#bae6fd"/>
        <stop offset="100%" stop-color="#38bdf8"/>
      </radialGradient>
      <radialGradient id="cream1" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="50%" stop-color="#fef3c7"/>
        <stop offset="100%" stop-color="#fde047"/>
      </radialGradient>
    </defs>
    <!-- Strings -->
    <path d="M 140,210 Q 180,350 200,480" fill="none" stroke="#86efac" stroke-width="2"/>
    <path d="M 260,210 Q 220,350 200,480" fill="none" stroke="#86efac" stroke-width="2"/>
    <path d="M 200,160 Q 200,320 200,480" fill="none" stroke="#86efac" stroke-width="2"/>
    <path d="M 160,280 Q 185,380 200,480" fill="none" stroke="#86efac" stroke-width="2"/>
    <path d="M 240,280 Q 215,380 200,480" fill="none" stroke="#86efac" stroke-width="2"/>
    <!-- Bow -->
    <g transform="translate(200, 480)">
      <circle cx="0" cy="-5" r="9" fill="#86efac"/>
      <path d="M -10,0 Q -25,30 -20,50" fill="none" stroke="#86efac" stroke-width="3"/>
      <path d="M 10,0 Q 25,30 20,50" fill="none" stroke="#86efac" stroke-width="3"/>
    </g>
    <!-- Balloons -->
    <g transform="translate(140, 180)"><ellipse cx="0" cy="0" rx="58" ry="70" fill="url(#sage1)"/><ellipse cx="-20" cy="-24" rx="12" ry="22" fill="#fff" opacity="0.6" transform="rotate(-30,-20,-24)"/></g>
    <g transform="translate(260, 180)"><ellipse cx="0" cy="0" rx="58" ry="70" fill="url(#sage2)"/><ellipse cx="-20" cy="-24" rx="12" ry="22" fill="#fff" opacity="0.6" transform="rotate(-30,-20,-24)"/></g>
    <g transform="translate(200, 120)"><ellipse cx="0" cy="0" rx="64" ry="76" fill="url(#cream1)"/><ellipse cx="-22" cy="-26" rx="14" ry="24" fill="#fff" opacity="0.7" transform="rotate(-30,-22,-26)"/></g>
    <g transform="translate(160, 250)"><ellipse cx="0" cy="0" rx="54" ry="65" fill="url(#sage2)"/></g>
    <g transform="translate(240, 250)"><ellipse cx="0" cy="0" rx="54" ry="65" fill="url(#sage1)"/></g>
  </svg>`;
  await svgToPng('balloon_cluster_sage.png', balloonSageSvg, 400, 520);

  // 13. wooden_alphabet_blocks.png (Stacked blocks O-N-E and B-A-B-Y)
  const blocksSvg = `
  <svg width="450" height="350" viewBox="0 0 450 350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wood1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#bae6fd"/>
        <stop offset="100%" stop-color="#7dd3fc"/>
      </linearGradient>
      <linearGradient id="wood2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="100%" stop-color="#facc15"/>
      </linearGradient>
      <linearGradient id="wood3" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
      <linearGradient id="wood4" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#e0f2fe"/>
        <stop offset="100%" stop-color="#bae6fd"/>
      </linearGradient>
      <filter id="blockShadow">
        <feDropShadow dx="3" dy="6" stdDeviation="4" flood-color="#0369a1" flood-opacity="0.2"/>
      </filter>
    </defs>
    <!-- Bottom row: B - A - B - Y -->
    <!-- Block B -->
    <g transform="translate(45, 200)" filter="url(#blockShadow)">
      <rect width="80" height="80" rx="14" fill="url(#wood1)"/>
      <rect x="8" y="8" width="64" height="64" rx="8" fill="#ffffff" opacity="0.6"/>
      <text x="40" y="56" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="800" font-size="44" fill="#0284c7">B</text>
    </g>
    <!-- Block A -->
    <g transform="translate(135, 200)" filter="url(#blockShadow)">
      <rect width="80" height="80" rx="14" fill="url(#wood2)"/>
      <rect x="8" y="8" width="64" height="64" rx="8" fill="#ffffff" opacity="0.6"/>
      <text x="40" y="56" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="800" font-size="44" fill="#ca8a04">A</text>
    </g>
    <!-- Block B2 -->
    <g transform="translate(225, 200)" filter="url(#blockShadow)">
      <rect width="80" height="80" rx="14" fill="url(#wood3)"/>
      <rect x="8" y="8" width="64" height="64" rx="8" fill="#ffffff" opacity="0.6"/>
      <text x="40" y="56" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="800" font-size="44" fill="#ffffff">B</text>
    </g>
    <!-- Block Y -->
    <g transform="translate(315, 200)" filter="url(#blockShadow)">
      <rect width="80" height="80" rx="14" fill="url(#wood4)"/>
      <rect x="8" y="8" width="64" height="64" rx="8" fill="#ffffff" opacity="0.6"/>
      <text x="40" y="56" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="800" font-size="44" fill="#0284c7">Y</text>
    </g>

    <!-- Top row: O - N - E -->
    <!-- Block O -->
    <g transform="translate(90, 110)" filter="url(#blockShadow)">
      <rect width="80" height="80" rx="14" fill="url(#wood3)"/>
      <rect x="8" y="8" width="64" height="64" rx="8" fill="#ffffff" opacity="0.5"/>
      <text x="40" y="56" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="800" font-size="44" fill="#ffffff">O</text>
    </g>
    <!-- Block N -->
    <g transform="translate(180, 110)" filter="url(#blockShadow)">
      <rect width="80" height="80" rx="14" fill="url(#wood1)"/>
      <rect x="8" y="8" width="64" height="64" rx="8" fill="#ffffff" opacity="0.6"/>
      <text x="40" y="56" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="800" font-size="44" fill="#0369a1">N</text>
    </g>
    <!-- Block E -->
    <g transform="translate(270, 110)" filter="url(#blockShadow)">
      <rect width="80" height="80" rx="14" fill="url(#wood2)"/>
      <rect x="8" y="8" width="64" height="64" rx="8" fill="#ffffff" opacity="0.6"/>
      <text x="40" y="56" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="800" font-size="44" fill="#b45309">E</text>
    </g>
  </svg>`;
  await svgToPng('wooden_alphabet_blocks.png', blocksSvg, 450, 350);

  // 14. baby_clothes.png (Cute gentleman baby suit onesie on wooden hanger)
  const babyClothesSvg = `
  <svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="onesieGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#e0f2fe"/>
      </linearGradient>
      <linearGradient id="vestGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>
    </defs>
    <!-- Wooden hanger -->
    <g transform="translate(200, 60)">
      <!-- Hook -->
      <path d="M 0,25 C 0,-10 25,-10 25,-25 C 25,-35 15,-40 0,-40 C -15,-40 -20,-30 -20,-20" fill="none" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Hanger wood bar -->
      <path d="M -110,35 Q 0,15 110,35 L 105,45 Q 0,25 -105,45 Z" fill="#d97706"/>
    </g>
    <!-- Onesie body -->
    <g transform="translate(200, 95)">
      <!-- Main white romper -->
      <path d="M -50,0 L -90,40 L -65,70 L -45,40 L -45,180 C -45,210 -25,230 0,230 C 25,230 45,210 45,180 L 45,40 L 65,70 L 90,40 L 50,0 Z" fill="url(#onesieGrad)" stroke="#bae6fd" stroke-width="2"/>
      <!-- Cute baby suspenders / vest -->
      <path d="M -40,30 L -40,160 L -15,160 L -15,30 Z" fill="url(#vestGrad)"/>
      <path d="M 15,30 L 15,160 L 40,160 L 40,30 Z" fill="url(#vestGrad)"/>
      <!-- White collar -->
      <polygon points="-30,0 0,20 -10,0" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
      <polygon points="30,0 0,20 10,0" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5"/>
      <!-- Gentleman Blue Bow Tie -->
      <polygon points="-22,12 0,20 -22,28" fill="#0284c7"/>
      <polygon points="22,12 0,20 22,28" fill="#0284c7"/>
      <circle cx="0" cy="20" r="4.5" fill="#38bdf8"/>
      <!-- Buttons -->
      <circle cx="0" cy="55" r="4" fill="#0369a1"/>
      <circle cx="0" cy="85" r="4" fill="#0369a1"/>
      <circle cx="0" cy="115" r="4" fill="#0369a1"/>
      <!-- Snaps at bottom -->
      <circle cx="-15" cy="210" r="3" fill="#94a3b8"/>
      <circle cx="0" cy="215" r="3" fill="#94a3b8"/>
      <circle cx="15" cy="210" r="3" fill="#94a3b8"/>
    </g>
  </svg>`;
  await svgToPng('baby_clothes.png', babyClothesSvg, 400, 400);

  // 15. rainbow_toy.png (Pastel nesting wooden rainbow toy)
  const rainbowSvg = `
  <svg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <!-- Base center at (200, 240) -->
    <!-- Arc 1 (Outer - Sky Blue) -->
    <path d="M 50,240 A 150,150 0 0,1 350,240 L 325,240 A 125,125 0 0,0 75,240 Z" fill="#0284c7"/>
    <!-- Arc 2 (Light Baby Blue) -->
    <path d="M 75,240 A 125,125 0 0,1 325,240 L 300,240 A 100,100 0 0,0 100,240 Z" fill="#38bdf8"/>
    <!-- Arc 3 (Soft Powder Blue) -->
    <path d="M 100,240 A 100,100 0 0,1 300,240 L 275,240 A 75,75 0 0,0 125,240 Z" fill="#bae6fd"/>
    <!-- Arc 4 (Soft Sage Green) -->
    <path d="M 125,240 A 75,75 0 0,1 275,240 L 250,240 A 50,50 0 0,0 150,240 Z" fill="#86efac"/>
    <!-- Arc 5 (Soft Warm Yellow/Cream) -->
    <path d="M 150,240 A 50,50 0 0,1 250,240 L 225,240 A 25,25 0 0,0 175,240 Z" fill="#fef08a"/>
    <!-- Little cloud accents at ends -->
    <circle cx="50" cy="240" r="14" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
    <circle cx="65" cy="235" r="16" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
    <circle cx="350" cy="240" r="14" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
    <circle cx="335" cy="235" r="16" fill="#ffffff" stroke="#bae6fd" stroke-width="2"/>
  </svg>`;
  await svgToPng('rainbow_toy.png', rainbowSvg, 400, 300);

  // 16. cloud_decoration.png (Dreamy smiling baby cloud with hanging stars)
  const cloudSvg = `
  <svg width="400" height="280" viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="70%" stop-color="#f0f9ff"/>
        <stop offset="100%" stop-color="#bae6fd"/>
      </linearGradient>
      <filter id="cloudShadow">
        <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0284c7" flood-opacity="0.15"/>
      </filter>
    </defs>
    <!-- Hanging stars -->
    <line x1="140" y1="160" x2="140" y2="230" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="140" y="245" font-size="20" fill="#facc15" text-anchor="middle">★</text>
    <line x1="200" y1="170" x2="200" y2="255" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="200" y="270" font-size="22" fill="#38bdf8" text-anchor="middle">★</text>
    <line x1="260" y1="160" x2="260" y2="225" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="3,3"/>
    <text x="260" y="240" font-size="18" fill="#facc15" text-anchor="middle">★</text>

    <!-- Cloud shape -->
    <g filter="url(#cloudShadow)">
      <path d="M 120,160 
               A 45,45 0 0,1 110,85 
               A 55,55 0 0,1 190,55 
               A 65,65 0 0,1 290,75 
               A 45,45 0 0,1 315,160 
               Z" fill="url(#cloudGrad)"/>
      <ellipse cx="205" cy="140" rx="110" ry="30" fill="url(#cloudGrad)"/>
    </g>
    <!-- Cute sleeping smiling eyes -->
    <path d="M 165,120 Q 175,128 185,120" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>
    <path d="M 215,120 Q 225,128 235,120" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>
    <!-- Cute little blush -->
    <circle cx="155" cy="130" r="8" fill="#f43f5e" opacity="0.35"/>
    <circle cx="245" cy="130" r="8" fill="#f43f5e" opacity="0.35"/>
    <!-- Gentle smile -->
    <path d="M 195,133 Q 200,138 205,133" fill="none" stroke="#0369a1" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`;
  await svgToPng('cloud_decoration.png', cloudSvg, 400, 280);

  // 17. star_particles.png (Golden and blue sparkle cluster)
  const starsSvg = `
  <svg width="350" height="350" viewBox="0 0 350 350" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="starGlow">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feComposite in="SourceGraphic" in2="blur" operator="over"/>
      </filter>
    </defs>
    <!-- Central big 4-point star -->
    <g transform="translate(175, 175)" filter="url(#starGlow)">
      <path d="M 0,-60 Q 5,-15 50,0 Q 5,15 0,60 Q -5,15 -50,0 Q -5,-15 0,-60 Z" fill="#facc15"/>
      <circle cx="0" cy="0" r="10" fill="#ffffff"/>
    </g>
    <!-- Surrounding sparkle stars -->
    <g transform="translate(80, 80)">
      <path d="M 0,-30 Q 3,-8 25,0 Q 3,8 0,30 Q -3,8 -25,0 Q -3,-8 0,-30 Z" fill="#38bdf8"/>
      <circle cx="0" cy="0" r="4" fill="#ffffff"/>
    </g>
    <g transform="translate(280, 100)">
      <path d="M 0,-35 Q 3,-9 30,0 Q 3,9 0,35 Q -3,9 -30,0 Q -3,-9 0,-35 Z" fill="#fde047"/>
      <circle cx="0" cy="0" r="5" fill="#ffffff"/>
    </g>
    <g transform="translate(90, 260)">
      <path d="M 0,-25 Q 2,-6 20,0 Q 2,6 0,25 Q -2,6 -20,0 Q -2,-6 0,-25 Z" fill="#7dd3fc"/>
    </g>
    <g transform="translate(260, 250)">
      <path d="M 0,-28 Q 3,-7 24,0 Q 3,7 0,28 Q -3,7 -24,0 Q -3,-7 0,-28 Z" fill="#facc15"/>
    </g>
    <!-- Tiny sparkle dots -->
    <circle cx="120" cy="180" r="3.5" fill="#ffffff"/>
    <circle cx="230" cy="160" r="4" fill="#38bdf8"/>
    <circle cx="180" cy="80" r="3" fill="#fde047"/>
    <circle cx="170" cy="270" r="3.5" fill="#93c5fd"/>
  </svg>`;
  await svgToPng('star_particles.png', starsSvg, 350, 350);

  // 18. flower_leaves.png (Delicate soft sage watercolor greenery branch)
  const leavesSvg = `
  <svg width="400" height="300" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <!-- Branch stem -->
    <path d="M 40,260 Q 150,200 240,120 Q 310,60 360,30" fill="none" stroke="#86efac" stroke-width="4" stroke-linecap="round"/>
    <!-- Leaves -->
    <path d="M 120,220 Q 90,170 110,150 Q 140,165 130,210 Z" fill="#a7f3d0"/>
    <path d="M 155,190 Q 200,160 215,185 Q 185,205 160,195 Z" fill="#86efac"/>
    <path d="M 190,160 Q 170,110 200,95 Q 220,125 195,155 Z" fill="#6ee7b7"/>
    <path d="M 235,125 Q 280,95 295,120 Q 265,140 240,130 Z" fill="#a7f3d0"/>
    <path d="M 280,90 Q 275,40 305,35 Q 320,65 285,85 Z" fill="#86efac"/>
    <path d="M 330,55 Q 370,30 380,50 Q 355,70 335,60 Z" fill="#6ee7b7"/>
    <!-- Cute baby blue berries -->
    <circle cx="105" cy="155" r="7" fill="#38bdf8"/>
    <circle cx="210" cy="190" r="6" fill="#38bdf8"/>
    <circle cx="295" cy="125" r="7" fill="#0284c7"/>
    <circle cx="300" cy="40" r="6.5" fill="#7dd3fc"/>
  </svg>`;
  await svgToPng('flower_leaves.png', leavesSvg, 400, 300);

  // 19. birthday_cake.png (2-Tier baby blue & cream birthday cake with golden "1" candle)
  const cakeSvg = `
  <svg width="400" height="480" viewBox="0 0 400 480" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cakeTier1" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#bae6fd"/>
        <stop offset="50%" stop-color="#e0f2fe"/>
        <stop offset="100%" stop-color="#7dd3fc"/>
      </linearGradient>
      <linearGradient id="cakeTier2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#7dd3fc"/>
        <stop offset="50%" stop-color="#bae6fd"/>
        <stop offset="100%" stop-color="#38bdf8"/>
      </linearGradient>
      <linearGradient id="goldCandle" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="100%" stop-color="#facc15"/>
      </linearGradient>
      <filter id="cakeShadow">
        <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#0284c7" flood-opacity="0.2"/>
      </filter>
    </defs>
    <!-- Cake Stand Plate -->
    <g filter="url(#cakeShadow)">
      <ellipse cx="200" cy="420" rx="140" ry="24" fill="#f8fafc" stroke="#e2e8f0" stroke-width="3"/>
      <path d="M 170,425 L 160,460 L 240,460 L 230,425 Z" fill="#e2e8f0"/>
      <ellipse cx="200" cy="460" rx="45" ry="10" fill="#cbd5e1"/>
    </g>

    <!-- Bottom Tier -->
    <g transform="translate(200, 310)">
      <rect x="-105" y="0" width="210" height="95" rx="15" fill="url(#cakeTier1)"/>
      <ellipse cx="0" cy="0" rx="105" ry="22" fill="#e0f2fe"/>
      <!-- Frosting drips -->
      <path d="M -105,5 
               Q -90,30 -75,10 
               Q -60,40 -45,12 
               Q -30,35 -15,10 
               Q 0,42 15,10 
               Q 30,35 45,12 
               Q 60,40 75,10 
               Q 90,30 105,5 
               L 105,0 L -105,0 Z" fill="#ffffff"/>
      <!-- Macarons / Pearls around bottom -->
      ${[-90, -60, -30, 0, 30, 60, 90].map(x => `
        <ellipse cx="${x}" cy="90" rx="10" ry="7" fill="#38bdf8"/>
        <ellipse cx="${x}" cy="88" rx="8" ry="5" fill="#bae6fd"/>
      `).join('')}
    </g>

    <!-- Top Tier -->
    <g transform="translate(200, 215)">
      <rect x="-70" y="0" width="140" height="85" rx="12" fill="url(#cakeTier2)"/>
      <ellipse cx="0" cy="0" rx="70" ry="18" fill="#bae6fd"/>
      <!-- White frosting drips top tier -->
      <path d="M -70,5 
               Q -55,25 -40,10 
               Q -25,30 -10,8 
               Q 5,30 20,8 
               Q 35,28 50,10 
               Q 60,22 70,5 
               L 70,0 L -70,0 Z" fill="#ffffff"/>
      <!-- Golden stars decoration -->
      <text x="-35" y="55" font-size="16" fill="#facc15">★</text>
      <text x="0" y="58" font-size="20" fill="#facc15" text-anchor="middle">★</text>
      <text x="35" y="55" font-size="16" fill="#facc15">★</text>
    </g>

    <!-- Candle Golden "1" -->
    <g transform="translate(200, 150)">
      <!-- Number 1 candle -->
      <path d="M -12,20 L 5,6 L 5,50 L -8,50 L -8,55 L 18,55 L 18,50 L 12,50 L 12,0 L -5,0 L -18,12 Z" fill="url(#goldCandle)" stroke="#ca8a04" stroke-width="1.5"/>
      <!-- Flame wick -->
      <line x1="4" y1="0" x2="4" y2="-10" stroke="#78350f" stroke-width="2"/>
      <!-- Candle Flame -->
      <path d="M 4,-12 C -4,-25 4,-38 4,-45 C 4,-38 12,-25 4,-12 Z" fill="#f97316"/>
      <path d="M 4,-14 C -1,-22 4,-30 4,-36 C 4,-30 9,-22 4,-14 Z" fill="#fef08a"/>
    </g>
  </svg>`;
  await svgToPng('birthday_cake.png', cakeSvg, 400, 480);

  // 20. gallery_frame.png (Polaroid scalloped frame with baby blue stitch)
  const frameSvg = `
  <svg width="450" height="520" viewBox="0 0 450 520" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="frameShadow">
        <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#0284c7" flood-opacity="0.18"/>
      </filter>
    </defs>
    <!-- Polaroid White Card -->
    <g filter="url(#frameShadow)">
      <rect x="15" y="15" width="420" height="490" rx="18" fill="#ffffff" stroke="#bae6fd" stroke-width="3"/>
      <!-- Stitched dashed blue line -->
      <rect x="25" y="25" width="400" height="470" rx="12" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6,4"/>
      <!-- Inner photo window -->
      <rect x="40" y="40" width="370" height="370" rx="10" fill="#f0f9ff" stroke="#bae6fd" stroke-width="1.5"/>
    </g>
    <!-- Cute Washi Tape at Top -->
    <g transform="translate(175, 5)">
      <rect x="0" y="0" width="100" height="26" fill="#7dd3fc" opacity="0.85" transform="rotate(-3, 50, 13)"/>
      <line x1="5" y1="13" x2="95" y2="13" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4,3" transform="rotate(-3, 50, 13)"/>
    </g>
  </svg>`;
  await svgToPng('gallery_frame.png', frameSvg, 450, 520);

  // 21. boss_baby_logo.png (THE BOSS BABY emblem matching reference screenshot)
  const bossBabyLogoSvg = `
  <svg width="550" height="240" viewBox="0 0 550 240" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bossBlueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="50%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#0369a1"/>
      </linearGradient>
      <filter id="bossShadow">
        <feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#0284c7" flood-opacity="0.4"/>
      </filter>
    </defs>
    <!-- "THE" pill -->
    <g transform="translate(275, 20)">
      <rect x="-35" y="0" width="70" height="22" rx="11" fill="#0284c7"/>
      <text x="0" y="16" text-anchor="middle" font-family="'Arial Black', Impact, sans-serif" font-weight="900" font-size="14" fill="#ffffff" letter-spacing="2">THE</text>
    </g>
    <!-- "BOSS" -->
    <g transform="translate(275, 105)" filter="url(#bossShadow)">
      <text x="0" y="0" text-anchor="middle" font-family="'Arial Black', Impact, sans-serif" font-weight="900" font-size="82" fill="url(#bossBlueGrad)" letter-spacing="1">BOSS</text>
      <!-- Baby head silhouette inside 'O' -->
      <circle cx="-16" cy="-28" r="16" fill="#ffffff"/>
      <!-- Little baby hair swirl -->
      <path d="M -16,-44 Q -10,-48 -14,-40" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- "BABY" with gentleman necktie in the 'A' -->
    <g transform="translate(275, 185)" filter="url(#bossShadow)">
      <text x="0" y="0" text-anchor="middle" font-family="'Arial Black', Impact, sans-serif" font-weight="900" font-size="82" fill="url(#bossBlueGrad)" letter-spacing="1">BABY</text>
      <!-- Tiny blue tie hanging in the 'A' -->
      <polygon points="-58,-28 -52,-28 -55,-22" fill="#ffffff"/>
      <polygon points="-56,-22 -54,-22 -52,-5 -55,0 -58,-5" fill="#ffffff"/>
    </g>
  </svg>`;
  await svgToPng('boss_baby_logo.png', bossBabyLogoSvg, 550, 240);

  // 22. baby_bottle.png (Matching screenshot top-left)
  const bottleSvg = `
  <svg width="320" height="460" viewBox="0 0 320 460" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="milkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="100%" stop-color="#f0f9ff"/>
      </linearGradient>
      <filter id="bottleShadow">
        <feDropShadow dx="-4" dy="8" stdDeviation="6" flood-color="#0284c7" flood-opacity="0.25"/>
      </filter>
    </defs>
    <g transform="translate(160, 230) rotate(-28)" filter="url(#bottleShadow)">
      <!-- Golden nipple / teat -->
      <path d="M -22,-140 C -22,-180 -12,-195 0,-195 C 12,-195 22,-180 22,-140 Z" fill="#facc15" stroke="#eab308" stroke-width="2"/>
      <!-- Blue Collar / ring -->
      <rect x="-42" y="-140" width="84" height="28" rx="8" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/>
      <!-- Bottle ridges -->
      <line x1="-32" y1="-132" x2="-32" y2="-120" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <line x1="-16" y1="-132" x2="-16" y2="-120" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <line x1="0" y1="-132" x2="0" y2="-120" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <line x1="16" y1="-132" x2="16" y2="-120" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <line x1="32" y1="-132" x2="32" y2="-120" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <!-- Glass bottle Body -->
      <rect x="-48" y="-112" width="96" height="230" rx="24" fill="#e0f2fe" opacity="0.6" stroke="#bae6fd" stroke-width="3"/>
      <!-- Milk level inside -->
      <path d="M -45,-15 Q 0,-30 45,-15 L 45,95 C 45,110 30,115 0,115 C -30,115 -45,110 -45,95 Z" fill="url(#milkGrad)"/>
      <!-- Measurement scale markings -->
      ${[-60, -35, -10, 15, 40, 65].map(y => `
        <line x1="-42" y1="${y}" x2="-22" y2="${y}" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <line x1="-42" y1="${y + 12}" x2="-30" y2="${y + 12}" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
      `).join('')}
      <!-- Highlight glare -->
      <path d="M 32,-90 L 32,80" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
    </g>
  </svg>`;
  await svgToPng('baby_bottle.png', bottleSvg, 320, 460);

  // 23. baby_pacifier.png (Matching screenshot top-right)
  const pacifierSvg = `
  <svg width="360" height="360" viewBox="0 0 360 360" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="paciBlue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#38bdf8"/>
        <stop offset="50%" stop-color="#0284c7"/>
        <stop offset="100%" stop-color="#0369a1"/>
      </linearGradient>
      <radialGradient id="teatGold" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="50%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#ca8a04"/>
      </radialGradient>
      <filter id="paciShadow">
        <feDropShadow dx="3" dy="6" stdDeviation="6" flood-color="#0284c7" flood-opacity="0.3"/>
      </filter>
    </defs>
    <g transform="translate(180, 180) rotate(15)" filter="url(#paciShadow)">
      <!-- Golden Teat / Nipple -->
      <ellipse cx="-45" cy="45" rx="55" ry="42" fill="url(#teatGold)" transform="rotate(-40, -45, 45)"/>
      <ellipse cx="-55" cy="35" rx="20" ry="12" fill="#ffffff" opacity="0.6" transform="rotate(-40, -55, 35)"/>
      <!-- Blue Shield Faceplate (Butterfly shape) -->
      <path d="M -50,-40 C -80,-90 0,-100 20,-60 C 40,-20 80,-30 80,20 C 80,70 10,70 -10,30 C -30,-10 -20,10 -50,-40 Z" fill="url(#paciBlue)"/>
      <!-- Air ventilation holes -->
      <circle cx="45" cy="-20" r="10" fill="#ffffff" opacity="0.9"/>
      <circle cx="-15" cy="-60" r="10" fill="#ffffff" opacity="0.9"/>
      <!-- Center ring base -->
      <circle cx="20" cy="-10" r="28" fill="#ffffff" stroke="#38bdf8" stroke-width="4"/>
      <circle cx="20" cy="-10" r="16" fill="#0284c7"/>
      <!-- Handle Ring -->
      <ellipse cx="65" cy="-35" rx="45" ry="35" fill="none" stroke="#bae6fd" stroke-width="12" stroke-linecap="round"/>
      <ellipse cx="65" cy="-35" rx="45" ry="35" fill="none" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
    </g>
  </svg>`;
  await svgToPng('baby_pacifier.png', pacifierSvg, 360, 360);

  // 24. baby_boss_character.png (Little Boss Baby in suit with blue tie)
  const bossBabyCharSvg = `
  <svg width="350" height="460" viewBox="0 0 350 460" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="suitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#1e293b"/>
        <stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
      <filter id="charShadow">
        <feDropShadow dx="0" dy="8" stdDeviation="6" flood-color="#0284c7" flood-opacity="0.25"/>
      </filter>
    </defs>
    <!-- Character group -->
    <g transform="translate(175, 230)" filter="url(#charShadow)">
      <!-- Legs & Black shiny shoes -->
      <rect x="-35" y="140" width="26" height="50" rx="8" fill="url(#suitGrad)"/>
      <rect x="9" y="140" width="26" height="50" rx="8" fill="url(#suitGrad)"/>
      <ellipse cx="-22" cy="190" rx="18" ry="10" fill="#020617"/>
      <ellipse cx="22" cy="190" rx="18" ry="10" fill="#020617"/>
      <!-- Suit jacket / torso -->
      <path d="M -55,45 L -45,150 L 45,150 L 55,45 Z" fill="url(#suitGrad)"/>
      <!-- Crisp White shirt -->
      <polygon points="-25,45 25,45 15,130 -15,130" fill="#ffffff"/>
      <!-- Sky Blue Executive Tie -->
      <polygon points="-8,50 8,50 0,62" fill="#0284c7"/>
      <polygon points="-6,62 6,62 8,115 0,128 -8,115" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>
      <!-- Suit lapels -->
      <polygon points="-55,45 -22,45 -5,110 -35,110" fill="#334155"/>
      <polygon points="55,45 22,45 5,110 35,110" fill="#334155"/>
      <!-- Baby hands crossed on chest / hips -->
      <circle cx="-50" cy="100" r="14" fill="#ffedd5"/>
      <circle cx="50" cy="100" r="14" fill="#ffedd5"/>

      <!-- Baby head (Chibi proportions) -->
      <!-- Ears -->
      <circle cx="-70" cy="-25" r="18" fill="#ffedd5"/>
      <circle cx="-70" cy="-25" r="9" fill="#fbcfe8"/>
      <circle cx="70" cy="-25" r="18" fill="#ffedd5"/>
      <circle cx="70" cy="-25" r="9" fill="#fbcfe8"/>
      <!-- Chubby cute face -->
      <ellipse cx="0" cy="-30" rx="72" ry="68" fill="#ffedd5"/>
      <!-- Blond Baby Boss slicked hair with signature swirl -->
      <path d="M -70,-45 C -70,-105 -20,-115 15,-105 C 55,-95 72,-60 70,-40 C 65,-50 40,-85 0,-85 C -45,-85 -60,-65 -70,-45 Z" fill="#fef08a"/>
      <path d="M 0,-85 C 15,-100 40,-95 35,-80 C 25,-82 10,-80 0,-85 Z" fill="#facc15"/>
      <!-- Cute confident eyebrows -->
      <path d="M -45,-48 Q -30,-58 -15,-50" fill="none" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M 15,-50 Q 30,-58 45,-48" fill="none" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Big bright baby eyes -->
      <ellipse cx="-30" cy="-30" rx="10" ry="12" fill="#0369a1"/>
      <circle cx="-30" cy="-30" r="7" fill="#0f172a"/>
      <circle cx="-27" cy="-33" r="3.5" fill="#ffffff"/>
      <ellipse cx="30" cy="-30" rx="10" ry="12" fill="#0369a1"/>
      <circle cx="30" cy="-30" r="7" fill="#0f172a"/>
      <circle cx="33" cy="-33" r="3.5" fill="#ffffff"/>
      <!-- Cute baby nose -->
      <ellipse cx="0" cy="-18" rx="4" ry="2.5" fill="#fca5a5"/>
      <!-- Confident little smirk -->
      <path d="M -12,-5 Q 0,-2 14,-7" fill="none" stroke="#991b1b" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Rosy cheeks -->
      <circle cx="-45" cy="-15" r="10" fill="#f43f5e" opacity="0.35"/>
      <circle cx="45" cy="-15" r="10" fill="#f43f5e" opacity="0.35"/>
    </g>
  </svg>`;
  await svgToPng('baby_boss_character.png', bossBabyCharSvg, 350, 460);

  // 25. invitation_plaque_frame.png (The scalloped ornate cloud frame matching screenshot)
  const plaqueSvg = `
  <svg width="800" height="1100" viewBox="0 0 800 1100" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="plaqueGrad" cx="50%" cy="50%" r="60%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="70%" stop-color="#f8fcff"/>
        <stop offset="100%" stop-color="#e0f2fe"/>
      </radialGradient>
      <filter id="plaqueGlow">
        <feDropShadow dx="0" dy="0" stdDeviation="15" flood-color="#38bdf8" flood-opacity="0.4"/>
      </filter>
    </defs>
    <!-- Scalloped ornate bracket outline -->
    <g filter="url(#plaqueGlow)">
      <path d="M 400,30 
               C 460,30 500,45 560,35 C 640,25 720,70 740,150 
               C 755,220 730,280 750,350 C 770,430 760,520 745,600 
               C 730,680 755,750 740,820 C 720,910 650,960 560,950 
               C 490,940 440,970 400,990 
               C 360,970 310,940 240,950 C 150,960 80,910 60,820 
               C 45,750 70,680 55,600 C 40,520 30,430 50,350 
               C 70,280 45,220 60,150 C 80,70 160,25 240,35 
               C 300,45 340,30 400,30 Z" 
            fill="url(#plaqueGrad)" stroke="#38bdf8" stroke-width="8"/>
      <!-- Inner Stitched dashed line -->
      <path d="M 400,48 
               C 455,48 495,62 550,52 C 625,43 700,84 720,160 
               C 734,225 710,285 730,350 C 750,425 740,515 725,595 
               C 710,670 735,740 720,805 C 700,890 635,938 550,928 
               C 485,920 435,950 400,970 
               C 365,950 315,920 250,928 C 165,938 100,890 80,805 
               C 65,740 90,670 75,595 C 60,515 50,425 70,350 
               C 90,285 66,225 80,160 C 100,84 175,43 250,52 
               C 305,62 345,48 400,48 Z" 
            fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="8,6" opacity="0.8"/>
    </g>
    <!-- Sparkles across the frame -->
    <text x="120" y="240" font-size="28" fill="#38bdf8">✦</text>
    <text x="680" y="260" font-size="32" fill="#38bdf8">✦</text>
    <text x="100" y="620" font-size="34" fill="#38bdf8">✦</text>
    <text x="700" y="600" font-size="30" fill="#38bdf8">✦</text>
    <text x="160" y="880" font-size="26" fill="#facc15">★</text>
    <text x="640" y="860" font-size="28" fill="#facc15">★</text>
  </svg>`;
  await svgToPng('invitation_plaque_frame.png', plaqueSvg, 800, 1100);

  // 26. Detail Section Icons:
  // icon_clock.png
  const clockSvg = `
  <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <!-- Clock circle -->
    <circle cx="100" cy="100" r="85" fill="#f0f9ff" stroke="#38bdf8" stroke-width="8"/>
    <circle cx="100" cy="100" r="70" fill="#ffffff" stroke="#bae6fd" stroke-width="2" stroke-dasharray="4,4"/>
    <!-- Teddy ears on clock -->
    <circle cx="45" cy="45" r="22" fill="#bae6fd" stroke="#38bdf8" stroke-width="5"/>
    <circle cx="45" cy="45" r="12" fill="#ffffff"/>
    <circle cx="155" cy="45" r="22" fill="#bae6fd" stroke="#38bdf8" stroke-width="5"/>
    <circle cx="155" cy="45" r="12" fill="#ffffff"/>
    <!-- Hands pointing to 4:00 (party time) -->
    <line x1="100" y1="100" x2="100" y2="50" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
    <line x1="100" y1="100" x2="135" y2="125" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
    <circle cx="100" cy="100" r="7" fill="#facc15"/>
  </svg>`;
  await svgToPng('icon_clock.png', clockSvg, 200, 200);

  // icon_location.png
  const locationSvg = `
  <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <path d="M 100,20 C 60,20 30,50 30,90 C 30,140 100,185 100,185 C 100,185 170,140 170,90 C 170,50 140,20 100,20 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="6"/>
    <circle cx="100" cy="85" r="32" fill="#ffffff"/>
    <!-- Little heart inside pin -->
    <path d="M 100,98 C 100,98 84,86 84,76 C 84,68 90,64 96,68 C 100,72 100,72 100,72 C 100,72 100,72 104,68 C 110,64 116,68 116,76 C 116,86 100,98 100,98 Z" fill="#f43f5e"/>
  </svg>`;
  await svgToPng('icon_location.png', locationSvg, 200, 200);

  // icon_calendar.png
  const calendarSvg = `
  <svg width="200" height="200" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <rect x="25" y="45" width="150" height="135" rx="20" fill="#ffffff" stroke="#38bdf8" stroke-width="6"/>
    <path d="M 25,45 L 175,45 L 175,80 L 25,80 Z" fill="#0284c7"/>
    <!-- Binder rings -->
    <rect x="55" y="25" width="14" height="35" rx="7" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    <rect x="130" y="25" width="14" height="35" rx="7" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
    <!-- Number 1 -->
    <text x="100" y="148" text-anchor="middle" font-family="'Baloo 2', Arial, sans-serif" font-weight="800" font-size="62" fill="#0284c7">1st</text>
  </svg>`;
  await svgToPng('icon_calendar.png', calendarSvg, 200, 200);

  // 27. 8 Photoshoot Gallery Images (High quality, charming illustrated baby photoshoot milestones):
  const galleryItems = [
    {
      file: 'gallery_baby_1.png',
      title: 'First Sweet Smile',
      age: '3 Months Old',
      bgGrad: ['#e0f2fe', '#bae6fd'],
      mainArt: `
        <!-- Baby portrait smile -->
        <circle cx="250" cy="220" r="110" fill="#ffedd5"/>
        <path d="M 180,180 C 200,120 300,120 320,180 C 310,140 280,135 250,135 C 220,135 190,140 180,180 Z" fill="#fde047"/>
        <ellipse cx="215" cy="210" rx="14" ry="16" fill="#0369a1"/><circle cx="218" cy="206" r="5" fill="#fff"/>
        <ellipse cx="285" cy="210" rx="14" ry="16" fill="#0369a1"/><circle cx="288" cy="206" r="5" fill="#fff"/>
        <path d="M 230,245 Q 250,268 270,245" fill="#f43f5e" stroke="#be123c" stroke-width="3"/>
        <circle cx="185" cy="230" r="16" fill="#f43f5e" opacity="0.35"/>
        <circle cx="315" cy="230" r="16" fill="#f43f5e" opacity="0.35"/>
        <!-- Cute knitted blue bonnet -->
        <path d="M 140,210 C 140,90 360,90 360,210" fill="none" stroke="#38bdf8" stroke-width="26" stroke-linecap="round"/>
        <circle cx="250" cy="80" r="22" fill="#ffffff"/>
      `
    },
    {
      file: 'gallery_baby_2.png',
      title: 'Little Architect',
      age: '5 Months Old',
      bgGrad: ['#f0fdf4', '#dcfce7'],
      mainArt: `
        <!-- Baby sitting playing with blocks -->
        <ellipse cx="250" cy="360" rx="160" ry="40" fill="#bbf7d0" opacity="0.6"/>
        <!-- Baby sitting -->
        <ellipse cx="250" cy="270" rx="70" ry="70" fill="#bae6fd"/>
        <circle cx="250" cy="180" r="60" fill="#ffedd5"/>
        <circle cx="230" cy="175" r="8" fill="#1e293b"/><circle cx="232" cy="172" r="2.5" fill="#fff"/>
        <circle cx="270" cy="175" r="8" fill="#1e293b"/><circle cx="272" cy="172" r="2.5" fill="#fff"/>
        <path d="M 242,195 Q 250,205 258,195" fill="none" stroke="#be123c" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="215" cy="188" r="9" fill="#f43f5e" opacity="0.35"/>
        <circle cx="285" cy="188" r="9" fill="#f43f5e" opacity="0.35"/>
        <!-- Stacked colorful blocks -->
        <rect x="140" y="270" width="55" height="55" rx="8" fill="#38bdf8"/>
        <text x="167" y="310" text-anchor="middle" font-family="'Baloo 2', Arial" font-weight="bold" font-size="32" fill="#fff">A</text>
        <rect x="140" y="210" width="55" height="55" rx="8" fill="#facc15"/>
        <text x="167" y="250" text-anchor="middle" font-family="'Baloo 2', Arial" font-weight="bold" font-size="32" fill="#fff">B</text>
        <rect x="310" y="250" width="60" height="60" rx="8" fill="#f472b6"/>
        <text x="340" y="292" text-anchor="middle" font-family="'Baloo 2', Arial" font-weight="bold" font-size="34" fill="#fff">C</text>
      `
    },
    {
      file: 'gallery_baby_3.png',
      title: 'The Big ONE Milestone',
      age: '7 Months Old',
      bgGrad: ['#eff6ff', '#dbeafe'],
      mainArt: `
        <!-- Giant balloon number 1 -->
        <g transform="translate(180, 160)">
          <text x="0" y="100" font-family="'Baloo 2', Arial" font-weight="900" font-size="220" fill="#38bdf8" stroke="#0284c7" stroke-width="6">1</text>
        </g>
        <!-- Baby hugging the number 1 -->
        <circle cx="310" cy="230" r="65" fill="#ffedd5"/>
        <circle cx="295" cy="225" r="7" fill="#1e293b"/><circle cx="297" cy="222" r="2.5" fill="#fff"/>
        <circle cx="330" cy="225" r="7" fill="#1e293b"/><circle cx="332" cy="222" r="2.5" fill="#fff"/>
        <path d="M 305,245 Q 315,255 325,245" fill="none" stroke="#be123c" stroke-width="3" stroke-linecap="round"/>
        <circle cx="280" cy="240" r="8" fill="#f43f5e" opacity="0.35"/>
        <circle cx="340" cy="240" r="8" fill="#f43f5e" opacity="0.35"/>
        <!-- Golden crown on baby -->
        <polygon points="290,165 300,175 310,158 320,175 330,165 325,182 295,182" fill="#facc15"/>
      `
    },
    {
      file: 'gallery_baby_4.png',
      title: 'Our Little Boss Tuxedo',
      age: '8 Months Old',
      bgGrad: ['#f8fafc', '#e2e8f0'],
      mainArt: `
        <!-- Baby in mini tuxedo -->
        <g transform="translate(250, 240)">
          <ellipse cx="0" cy="80" rx="80" ry="75" fill="#0f172a"/>
          <polygon points="-25,10 25,10 15,90 -15,90" fill="#ffffff"/>
          <polygon points="-14,15 0,25 -14,35" fill="#0284c7"/>
          <polygon points="14,15 0,25 14,35" fill="#0284c7"/>
          <circle cx="0" cy="25" r="4" fill="#38bdf8"/>
          <!-- Head -->
          <circle cx="0" cy="-45" r="65" fill="#ffedd5"/>
          <circle cx="-25" cy="-48" r="7" fill="#0f172a"/><circle cx="-23" cy="-51" r="2.5" fill="#fff"/>
          <circle cx="25" cy="-48" r="7" fill="#0f172a"/><circle cx="27" cy="-51" r="2.5" fill="#fff"/>
          <path d="M -10,-25 Q 0,-15 10,-25" fill="none" stroke="#be123c" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="-42" cy="-35" r="9" fill="#f43f5e" opacity="0.35"/>
          <circle cx="42" cy="-35" r="9" fill="#f43f5e" opacity="0.35"/>
          <!-- Baby sunglasses slightly lowered -->
          <rect x="-45" y="-55" width="38" height="22" rx="6" fill="#0284c7" opacity="0.9"/>
          <rect x="7" y="-55" width="38" height="22" rx="6" fill="#0284c7" opacity="0.9"/>
          <line x1="-7" y1="-44" x2="7" y2="-44" stroke="#0284c7" stroke-width="3"/>
        </g>
      `
    },
    {
      file: 'gallery_baby_5.png',
      title: 'Curious Adventures',
      age: '9 Months Old',
      bgGrad: ['#fefce8', '#fef08a'],
      mainArt: `
        <!-- Baby crawling happily -->
        <g transform="translate(250, 230)">
          <!-- Crawling body -->
          <ellipse cx="-20" cy="40" rx="65" ry="45" fill="#38bdf8" transform="rotate(-15, -20, 40)"/>
          <!-- Head looking back up -->
          <circle cx="50" cy="-20" r="60" fill="#ffedd5"/>
          <circle cx="35" cy="-25" r="8" fill="#1e293b"/><circle cx="37" cy="-28" r="3" fill="#fff"/>
          <circle cx="70" cy="-25" r="8" fill="#1e293b"/><circle cx="72" cy="-28" r="3" fill="#fff"/>
          <path d="M 45,5 Q 55,15 65,5" fill="none" stroke="#be123c" stroke-width="3" stroke-linecap="round"/>
          <circle cx="20" cy="-5" r="9" fill="#f43f5e" opacity="0.35"/>
          <circle cx="85" cy="-5" r="9" fill="#f43f5e" opacity="0.35"/>
          <!-- Little crawler knees & feet -->
          <circle cx="-75" cy="55" r="20" fill="#bae6fd"/>
          <circle cx="0" cy="75" r="18" fill="#ffedd5"/>
        </g>
      `
    },
    {
      file: 'gallery_baby_6.png',
      title: 'Cake Smash Joy',
      age: '11 Months Old',
      bgGrad: ['#fdf2f8', '#fce7f3'],
      mainArt: `
        <!-- Birthday mini smash cake -->
        <rect x="180" y="270" width="140" height="60" rx="10" fill="#38bdf8"/>
        <ellipse cx="250" cy="270" rx="70" ry="16" fill="#e0f2fe"/>
        <!-- Frosting splatters -->
        <circle cx="160" cy="300" r="10" fill="#38bdf8"/>
        <circle cx="340" cy="290" r="12" fill="#38bdf8"/>
        <!-- Baby laughing with frosting on nose -->
        <circle cx="250" cy="160" r="65" fill="#ffedd5"/>
        <path d="M 220,150 Q 230,140 240,150" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
        <path d="M 260,150 Q 270,140 280,150" fill="none" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>
        <!-- Frosting dab on nose -->
        <ellipse cx="250" cy="165" rx="8" ry="7" fill="#38bdf8"/>
        <!-- Big open mouth laugh -->
        <path d="M 230,180 Q 250,210 270,180 Z" fill="#e11d48"/>
        <!-- Birthday party hat -->
        <polygon points="215,105 285,105 250,20" fill="#facc15" stroke="#eab308" stroke-width="2"/>
        <circle cx="250" cy="18" r="10" fill="#38bdf8"/>
      `
    },
    {
      file: 'gallery_baby_7.png',
      title: 'Sweet Lullaby Dreams',
      age: '10 Months Old',
      bgGrad: ['#f0f9ff', '#e0f2fe'],
      mainArt: `
        <!-- Moon and stars cradle -->
        <path d="M 270,80 C 180,80 150,180 200,260 C 130,220 120,120 190,70 C 220,50 250,60 270,80 Z" fill="#facc15"/>
        <!-- Baby asleep on soft fluffy cloud -->
        <ellipse cx="250" cy="270" rx="140" ry="45" fill="#ffffff"/>
        <ellipse cx="230" cy="240" rx="55" ry="40" fill="#ffedd5"/>
        <!-- Closed sleeping eyes with lashes -->
        <path d="M 215,235 Q 225,245 235,235" fill="none" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>
        <circle cx="195" cy="242" r="9" fill="#f43f5e" opacity="0.35"/>
        <!-- Cozy baby blanket with stars -->
        <path d="M 200,250 C 220,240 320,240 330,290 L 190,290 Z" fill="#38bdf8"/>
        <text x="260" y="275" font-size="18" fill="#ffffff">★</text>
      `
    },
    {
      file: 'gallery_baby_8.png',
      title: 'Wrapped in Family Love',
      age: '12 Months Old',
      bgGrad: ['#fdf4ff', '#fae8ff'],
      mainArt: `
        <!-- Heart background glow -->
        <path d="M 250,330 C 250,330 110,230 110,140 C 110,70 170,40 220,80 C 250,110 250,110 250,110 C 250,110 250,110 280,80 C 330,40 390,70 390,140 C 390,230 250,330 250,330 Z" fill="#bae6fd" opacity="0.45"/>
        <!-- Big caring hands holding baby -->
        <circle cx="250" cy="200" r="70" fill="#ffedd5"/>
        <circle cx="230" cy="195" r="8" fill="#1e293b"/><circle cx="232" cy="192" r="2.8" fill="#fff"/>
        <circle cx="270" cy="195" r="8" fill="#1e293b"/><circle cx="272" cy="192" r="2.8" fill="#fff"/>
        <path d="M 240,220 Q 250,230 260,220" fill="none" stroke="#be123c" stroke-width="3" stroke-linecap="round"/>
        <circle cx="210" cy="210" r="10" fill="#f43f5e" opacity="0.4"/>
        <circle cx="290" cy="210" r="10" fill="#f43f5e" opacity="0.4"/>
        <!-- Little blue bow tie on baby -->
        <polygon points="238,260 250,266 238,272" fill="#0284c7"/>
        <polygon points="262,260 250,266 262,272" fill="#0284c7"/>
        <circle cx="250" cy="266" r="4" fill="#38bdf8"/>
      `
    }
  ];

  for (const item of galleryItems) {
    const itemSvg = `
    <svg width="500" height="500" viewBox="0 0 500 500" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg_${item.file.replace('.png', '')}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${item.bgGrad[0]}"/>
          <stop offset="100%" stop-color="${item.bgGrad[1]}"/>
        </linearGradient>
      </defs>
      <!-- Polaroid Background -->
      <rect width="500" height="500" rx="20" fill="#ffffff"/>
      <!-- Inner Photo Frame with Gradient -->
      <rect x="25" y="25" width="450" height="390" rx="14" fill="url(#bg_${item.file.replace('.png', '')})"/>
      <!-- Decorative stars in background -->
      <text x="50" y="70" font-size="20" fill="#38bdf8" opacity="0.6">✦</text>
      <text x="430" y="80" font-size="24" fill="#facc15" opacity="0.7">★</text>
      <text x="420" y="380" font-size="20" fill="#38bdf8" opacity="0.6">✦</text>
      <!-- Main Portrait Art -->
      ${item.mainArt}
      <!-- Polaroid Label at Bottom -->
      <text x="250" y="445" text-anchor="middle" font-family="'Playfair Display', Georgia, serif" font-weight="700" font-size="22" fill="#0f172a">${item.title}</text>
      <text x="250" y="475" text-anchor="middle" font-family="'Poppins', sans-serif" font-weight="500" font-size="14" fill="#64748b" letter-spacing="1">${item.age}</text>
    </svg>`;
    await svgToPng(item.file, itemSvg, 500, 500);
  }

  console.log('✓ All 27 premium assets generated successfully in public/assets/!');
}

generateAll().catch(console.error);
