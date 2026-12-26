/* Code-drawn recreations of the three main Baptist churches of Camagüey,
   in a warm editorial-illustration style.
   Based on researched entries:
   - 1ra de Céspedes: wooden temple with two towers (Céspedes, Camagüey; Baptist work since 1905).
   - 1ra de Camagüey: stone façade with arched window and tower (General Gómez #451; temple dedicated 17 July 1904).
   - 1ra de Vertientes: plain gabled temple with side wings (Vertientes, Camagüey). */

const INK = "#4a3424";

export function ChurchCespedes() {
  return (
    <svg
      viewBox="0 0 480 220"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label="1ra de Céspedes: templo bautista de madera con dos torres"
    >
      <title>1ra de Céspedes · Iglesia Bautista de Céspedes, Camagüey</title>
      <defs>
        <linearGradient id="cp-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7eedd" />
          <stop offset="1" stopColor="#e0cfb2" />
        </linearGradient>
        <linearGradient id="cp-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a9784d" />
          <stop offset="1" stopColor="#7a5033" />
        </linearGradient>
        <linearGradient id="cp-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c87a52" />
          <stop offset="1" stopColor="#944d2c" />
        </linearGradient>
        <linearGradient id="cp-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b8ced5" />
          <stop offset="1" stopColor="#516875" />
        </linearGradient>
      </defs>

      {/* Sky: soft clouds and birds */}
      <path d="M46 38c8-8 21-6 26 2 8-6 19-3 22 5 9 0 14 4 14 8H33c0-7 6-12 13-15Z" fill="#fffaf0" opacity=".6" />
      <path d="M372 28c7-6 17-5 21 2 6-5 15-2 17 4 7 0 12 3 12 6h-59c0-5 4-9 9-12Z" fill="#fffaf0" opacity=".5" />
      <path d="M296 44q4-4 8 0M308 40q4-4 8 0M320 46q3-3 6 0" fill="none" stroke="#6f5b47" strokeWidth="1.2" strokeLinecap="round" opacity=".55" />

      {/* Background trees */}
      <g opacity=".85">
        <path d="M32 207V136" stroke="#6c4d35" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="32" cy="120" rx="26" ry="30" fill="#74835f" />
        <ellipse cx="48" cy="136" rx="19" ry="22" fill="#5c6c4b" />
        <ellipse cx="18" cy="142" rx="17" ry="19" fill="#8b9a73" />
        <path d="M450 207V140" stroke="#6c4d35" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="450" cy="122" rx="24" ry="28" fill="#6f7e5b" />
        <ellipse cx="434" cy="138" rx="18" ry="20" fill="#566647" />
        <ellipse cx="466" cy="144" rx="15" ry="17" fill="#87966f" />
      </g>

      {/* Ground shadow */}
      <ellipse cx="240" cy="207" rx="198" ry="6.5" fill="#6b4c30" opacity=".22" />

      {/* Left tower */}
      <g>
        <rect x="100" y="94" width="60" height="112" fill="url(#cp-wall)" />
        <rect x="143" y="94" width="17" height="112" fill="#b4946d" opacity=".4" />
        <rect x="100" y="94" width="5" height="112" fill="#8f6d4c" opacity=".7" />
        <rect x="155" y="94" width="5" height="112" fill="#8f6d4c" opacity=".7" />
        {[112, 122, 132, 142, 152, 162, 172, 182, 192, 202].map((y) => (
          <line key={y} x1="105" y1={y} x2="155" y2={y} stroke="#b59874" strokeWidth=".8" opacity=".5" />
        ))}
        <rect x="98" y="91" width="64" height="6" fill="#7a583a" />
        <path d="M110 128V110a8 8 0 0 1 16 0v18Z" fill="#3e4a4b" />
        <path d="M134 128V110a8 8 0 0 1 16 0v18Z" fill="#3e4a4b" />
        {[112, 117, 122, 127].map((y) => (
          <line key={`l${y}`} x1="111" y1={y} x2="125" y2={y} stroke="#cdb795" strokeWidth="1" opacity=".7" />
        ))}
        {[112, 117, 122, 127].map((y) => (
          <line key={`r${y}`} x1="135" y1={y} x2="149" y2={y} stroke="#cdb795" strokeWidth="1" opacity=".7" />
        ))}
        <path d="M123 202V158a7 7 0 0 1 14 0v44Z" fill="#6a482e" />
        <path d="M125.5 200V160a4.5 4.5 0 0 1 9 0v40Z" fill="url(#cp-glass)" />
        <line x1="130" y1="164" x2="130" y2="200" stroke="#6a482e" strokeWidth="1.1" />
        <polygon points="90,96 130,54 170,96" fill="url(#cp-roof)" stroke="#6e3d26" strokeWidth="1.2" />
        <polygon points="130,54 130,96 90,96" fill="#fff3df" opacity=".09" />
        <line x1="130" y1="54" x2="130" y2="32" stroke="#6f5330" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="122" y1="40" x2="138" y2="40" stroke="#6f5330" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="130" cy="54" r="2.6" fill="#b98f45" />
      </g>

      {/* Right tower */}
      <g>
        <rect x="318" y="84" width="64" height="122" fill="url(#cp-wall)" />
        <rect x="363" y="84" width="19" height="122" fill="#b4946d" opacity=".4" />
        <rect x="318" y="84" width="5" height="122" fill="#8f6d4c" opacity=".7" />
        <rect x="377" y="84" width="5" height="122" fill="#8f6d4c" opacity=".7" />
        {[102, 112, 122, 132, 142, 152, 162, 172, 182, 192, 202].map((y) => (
          <line key={y} x1="323" y1={y} x2="377" y2={y} stroke="#b59874" strokeWidth=".8" opacity=".5" />
        ))}
        <rect x="316" y="81" width="68" height="6" fill="#7a583a" />
        <path d="M330 124V104a8 8 0 0 1 16 0v20Z" fill="#3e4a4b" />
        <path d="M354 124V104a8 8 0 0 1 16 0v20Z" fill="#3e4a4b" />
        {[106, 111, 116, 121].map((y) => (
          <line key={`l${y}`} x1="331" y1={y} x2="345" y2={y} stroke="#cdb795" strokeWidth="1" opacity=".7" />
        ))}
        {[106, 111, 116, 121].map((y) => (
          <line key={`r${y}`} x1="355" y1={y} x2="369" y2={y} stroke="#cdb795" strokeWidth="1" opacity=".7" />
        ))}
        <path d="M340 202V153a10 10 0 0 1 20 0v49Z" fill="#6a482e" />
        <path d="M343 200V153a7 7 0 0 1 14 0v47Z" fill="url(#cp-glass)" />
        <line x1="350" y1="146" x2="350" y2="200" stroke="#6a482e" strokeWidth="1.4" />
        <line x1="343" y1="172" x2="357" y2="172" stroke="#6a482e" strokeWidth="1.2" />
        <polygon points="306,86 350,38 394,86" fill="url(#cp-roof)" stroke="#6e3d26" strokeWidth="1.2" />
        <polygon points="350,38 350,86 306,86" fill="#fff3df" opacity=".09" />
        <line x1="350" y1="38" x2="350" y2="16" stroke="#6f5330" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="341" y1="24" x2="359" y2="24" stroke="#6f5330" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="350" cy="38" r="2.6" fill="#b98f45" />
      </g>

      {/* Central wooden nave */}
      <g>
        <rect x="164" y="128" width="152" height="78" fill="url(#cp-wall)" />
        <rect x="292" y="128" width="24" height="78" fill="#b4946d" opacity=".35" />
        <rect x="164" y="128" width="5" height="78" fill="#8f6d4c" opacity=".7" />
        <rect x="311" y="128" width="5" height="78" fill="#8f6d4c" opacity=".7" />
        {[140, 150, 160, 170, 180, 190, 200].map((y) => (
          <line key={y} x1="169" y1={y} x2="311" y2={y} stroke="#b59874" strokeWidth=".8" opacity=".5" />
        ))}
        <rect x="164" y="128" width="152" height="5" fill="#5f4630" opacity=".25" />
        <polygon points="150,128 240,78 330,128" fill="url(#cp-roof)" stroke="#6e3d26" strokeWidth="1.2" />
        <polygon points="150,128 240,78 240,128" fill="#fff3df" opacity=".09" />
        {[166, 178, 190, 202, 214, 226, 238, 250, 262, 274, 286, 298, 310].map((x) => (
          <line key={x} x1={x} y1="88" x2={x} y2="126" stroke="#7d3f26" strokeWidth=".7" opacity=".28" />
        ))}
        <circle cx="240" cy="122" r="11" fill="#6a482e" />
        <circle cx="240" cy="122" r="8" fill="url(#cp-glass)" />
        <path d="M240 114v16M232 122h16M234.5 116.5l11 11M245.5 116.5l-11 11" stroke="#6a482e" strokeWidth="1.1" />

        {/* Door */}
        <path d="M214 206V176a26 26 0 0 1 52 0v30Z" fill="#5d4029" />
        <path d="M220 176a20 20 0 0 1 40 0Z" fill="url(#cp-glass)" />
        <path d="M240 156v20M228 158l6 18M252 158l-6 18M220 170h40" stroke="#5d4029" strokeWidth="1.2" fill="none" />
        <rect x="220" y="176" width="40" height="30" fill="url(#cp-wood)" />
        <line x1="240" y1="176" x2="240" y2="206" stroke="#4d3322" strokeWidth="1.6" />
        <rect x="224" y="180" width="12" height="22" fill="none" stroke="#5a3d27" strokeWidth="1" opacity=".7" />
        <rect x="244" y="180" width="12" height="22" fill="none" stroke="#5a3d27" strokeWidth="1" opacity=".7" />
        <circle cx="236.5" cy="192" r="1.5" fill="#d8b25e" />
        <circle cx="243.5" cy="192" r="1.5" fill="#d8b25e" />

        {/* Side windows */}
        {[188, 292].map((x) => (
          <g key={x}>
            <path d={`M${x - 12} 196v-32a12 12 0 0 1 24 0v32Z`} fill="#6a482e" />
            <path d={`M${x - 9} 194v-30a9 9 0 0 1 18 0v30Z`} fill="url(#cp-glass)" />
            <line x1={x} y1="156" x2={x} y2="194" stroke="#6a482e" strokeWidth="1.2" />
            <line x1={x - 9} y1="174" x2={x + 9} y2="174" stroke="#6a482e" strokeWidth="1.2" />
            <rect x={x - 14} y="196" width="28" height="4" fill="#d8c6a6" />
          </g>
        ))}

        {/* Stone steps */}
        <rect x="208" y="204" width="64" height="5" fill="#eadfcb" />
        <rect x="202" y="208" width="76" height="5" fill="#d9c9ad" />
        <rect x="196" y="212" width="88" height="4" fill="#c8b594" />
      </g>

      {/* Shrubs */}
      <g>
        <ellipse cx="76" cy="200" rx="17" ry="11" fill="#7a8a63" />
        <ellipse cx="60" cy="203" rx="13" ry="8" fill="#64744f" />
        <ellipse cx="90" cy="203" rx="12" ry="7" fill="#8b9a73" />
        <ellipse cx="420" cy="201" rx="16" ry="10" fill="#74835f" />
        <ellipse cx="437" cy="203" rx="12" ry="8" fill="#5c6c4b" />
        <ellipse cx="403" cy="204" rx="11" ry="6" fill="#8b9a73" />
      </g>
      <line x1="0" y1="206.5" x2="480" y2="206.5" stroke={INK} strokeWidth=".8" opacity=".35" />
    </svg>
  );
}

export function ChurchCamaguey() {
  const stoneJointsLeft = [132, 146, 160, 174, 188, 202];
  return (
    <svg
      viewBox="0 0 480 220"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label="1ra de Camagüey: templo bautista de piedra con fachada clásica"
    >
      <title>1ra de Camagüey · I Iglesia Bautista de Camagüey, General Gómez #451</title>
      <defs>
        <linearGradient id="cg-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eee7d9" />
          <stop offset="1" stopColor="#d2c9b6" />
        </linearGradient>
        <linearGradient id="cg-stone" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f3ecdf" />
          <stop offset="1" stopColor="#d8cfbc" />
        </linearGradient>
        <linearGradient id="cg-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b3cad2" />
          <stop offset="1" stopColor="#4c6270" />
        </linearGradient>
        <linearGradient id="cg-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#966a45" />
          <stop offset="1" stopColor="#6c482c" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <path d="M52 34c8-8 22-6 27 2 8-6 20-3 23 5 9 0 14 4 14 8H38c0-7 6-12 14-15Z" fill="#fffaf0" opacity=".55" />
      <path d="M388 48c6-6 16-5 20 1 6-4 14-2 16 4 7 0 11 3 11 6h-56c0-5 4-8 9-11Z" fill="#fffaf0" opacity=".45" />
      <path d="M78 62q4-4 8 0M90 58q4-4 8 0" fill="none" stroke="#6f5b47" strokeWidth="1.2" strokeLinecap="round" opacity=".5" />

      {/* Urban plaza: paved apron and ground shadow */}
      <ellipse cx="244" cy="207" rx="200" ry="6.5" fill="#6b4c30" opacity=".22" />
      <polygon points="44,206 456,206 474,215 26,215" fill="#dccbb0" opacity=".85" />
      {[70, 120, 170, 220, 270, 320, 370, 420].map((x) => (
        <line
          key={x}
          x1={x}
          y1="206"
          x2={x + (x - 240) * 0.075}
          y2="215"
          stroke="#b3a488"
          strokeWidth=".8"
          opacity=".45"
        />
      ))}
      <line x1="48" y1="210.5" x2="452" y2="210.5" stroke="#b3a488" strokeWidth=".8" opacity=".4" />

      {/* Wrought-iron fence and stone base on the left */}
      <g>
        <rect x="6" y="194" width="78" height="12" fill="#d8cfbe" />
        <rect x="4" y="191" width="82" height="4" fill="#e9e2d4" />
        <rect x="6" y="194" width="78" height="3" fill="#b9b09d" opacity=".5" />
        <line x1="6" y1="172" x2="84" y2="172" stroke="#5a5246" strokeWidth="1.8" />
        {[12, 21, 30, 39, 48, 57, 66, 75, 83].map((x) => (
          <g key={x}>
            <line x1={x} y1="172" x2={x} y2="191" stroke="#5a5246" strokeWidth="1.2" />
            <circle cx={x} cy="170" r="1.5" fill="#5a5246" />
          </g>
        ))}
      </g>

      {/* Street lamp on the left */}
      <g>
        <circle cx="44" cy="134" r="16" fill="#ffe9b8" opacity=".22" />
        <rect x="40" y="203" width="8" height="4" fill="#4a4136" />
        <rect x="42.8" y="140" width="2.4" height="63" fill="#4a4136" />
        <polygon points="36,140 52,140 56,128 32,128" fill="#f6e3b4" stroke="#4a4136" strokeWidth="1.1" />
        <line x1="44" y1="128" x2="44" y2="140" stroke="#4a4136" strokeWidth=".8" opacity=".6" />
        <polygon points="30,128 58,128 44,118" fill="#4a4136" />
        <circle cx="44" cy="116" r="2" fill="#4a4136" />
      </g>

      {/* Wrought-iron fence and shorter lamp on the right */}
      <g>
        <rect x="440" y="195" width="38" height="11" fill="#d8cfbe" />
        <rect x="438" y="192" width="42" height="4" fill="#e9e2d4" />
        <line x1="440" y1="176" x2="478" y2="176" stroke="#5a5246" strokeWidth="1.7" />
        {[445, 454, 463, 472].map((x) => (
          <g key={x}>
            <line x1={x} y1="176" x2={x} y2="192" stroke="#5a5246" strokeWidth="1.2" />
            <circle cx={x} cy="174" r="1.4" fill="#5a5246" />
          </g>
        ))}
        <circle cx="458" cy="142" r="13" fill="#ffe9b8" opacity=".2" />
        <rect x="454" y="204" width="8" height="4" fill="#4a4136" />
        <rect x="456.8" y="148" width="2.4" height="57" fill="#4a4136" />
        <polygon points="451,148 465,148 468,138 448,138" fill="#f6e3b4" stroke="#4a4136" strokeWidth="1" />
        <polygon points="446,138 470,138 458,130" fill="#4a4136" />
        <circle cx="458" cy="128" r="1.8" fill="#4a4136" />
      </g>

      {/* Stone tower (right) */}
      <g>
        <rect x="352" y="92" width="76" height="114" fill="url(#cg-stone)" />
        <rect x="409" y="92" width="19" height="114" fill="#8b8474" opacity=".25" />
        {[108, 124, 140, 156, 172, 188, 202].map((y) => (
          <line key={y} x1="353" y1={y} x2="427" y2={y} stroke="#a79f8f" strokeWidth=".8" opacity=".5" />
        ))}
        <line x1="376" y1="92" x2="376" y2="206" stroke="#a79f8f" strokeWidth=".7" opacity=".4" />
        <line x1="404" y1="92" x2="404" y2="206" stroke="#a79f8f" strokeWidth=".7" opacity=".4" />
        <path d="M362 136V114a10 10 0 0 1 20 0v22Z" fill="#435259" />
        <path d="M394 136V114a10 10 0 0 1 20 0v22Z" fill="#435259" />
        {[116, 121, 126, 131].map((y) => (
          <line key={`l${y}`} x1="364" y1={y} x2="380" y2={y} stroke="#cdb795" strokeWidth="1" opacity=".65" />
        ))}
        {[116, 121, 126, 131].map((y) => (
          <line key={`r${y}`} x1="396" y1={y} x2="412" y2={y} stroke="#cdb795" strokeWidth="1" opacity=".65" />
        ))}
        <circle cx="390" cy="160" r="10" fill="#6a5a44" />
        <circle cx="390" cy="160" r="7" fill="url(#cg-glass)" />
        <path d="M390 154v6l4 3" fill="none" stroke="#5f4a36" strokeWidth="1.3" strokeLinecap="round" />
        <rect x="346" y="85" width="88" height="8" fill="#e8e1d3" />
        <rect x="346" y="93" width="88" height="3" fill="#a79f8f" opacity=".5" />
        <rect x="350" y="74" width="80" height="5" fill="#ddd5c5" />
        {[354, 367, 380, 393, 406, 419].map((x) => (
          <rect key={x} x={x} y="68" width="5" height="7" fill="#d0c7b5" />
        ))}
        <rect x="348" y="60" width="7" height="15" fill="#ddd5c5" />
        <rect x="425" y="60" width="7" height="15" fill="#ddd5c5" />
        <path d="M351.5 60l0 -7M429.5 60l0 -7" stroke="#8f836e" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Main stone façade */}
      <g>
        {/* Gable wall and pediment */}
        <polygon points="96,110 216,62 336,110" fill="url(#cg-stone)" />
        <polygon points="86,111 216,55 346,111 338,117 216,65 94,117" fill="#ece5d8" stroke="#9b927f" strokeWidth="1" />
        <polygon points="106,109 216,69 326,109" fill="#d7cfbe" />
        <line x1="216" y1="55" x2="216" y2="28" stroke="#7a6448" strokeWidth="3" strokeLinecap="round" />
        <line x1="206" y1="37" x2="226" y2="37" stroke="#7a6448" strokeWidth="3" strokeLinecap="round" />
        <circle cx="216" cy="55" r="3" fill="#b98f45" />

        {/* Entablature */}
        <rect x="90" y="108" width="252" height="9" fill="#f0eade" />
        <rect x="90" y="117" width="252" height="3" fill="#a79f8f" opacity=".45" />
        {Array.from({ length: 20 }, (_, i) => 98 + i * 12).map((x) => (
          <rect key={x} x={x} y="119" width="6" height="4" fill="#cfc6b4" />
        ))}

        {/* Wall */}
        <rect x="98" y="122" width="236" height="84" fill="url(#cg-wall)" />
        <rect x="300" y="122" width="34" height="84" fill="#8b8474" opacity=".22" />
        {stoneJointsLeft.map((y) => (
          <line key={y} x1="99" y1={y} x2="333" y2={y} stroke="#a79f8f" strokeWidth=".8" opacity=".45" />
        ))}
        {[112, 140, 112, 140, 112, 140, 112, 140].map((x, i) => (
          <line key={i} x1={x + 30 + (i % 2) * 20} y1={128 + i * 14} x2={x + 30 + (i % 2) * 20} y2={134 + i * 14} stroke="#a79f8f" strokeWidth=".7" opacity=".35" />
        ))}

        {/* Pilasters */}
        {[102, 160, 254, 312].map((x) => (
          <g key={x}>
            <rect x={x} y="124" width="10" height="82" fill="#e6dfd0" />
            <rect x={x + 7} y="124" width="3" height="82" fill="#b5ac99" opacity=".7" />
            <rect x={x - 2} y="124" width="14" height="5" fill="#f0eade" />
            <rect x={x - 2} y="200" width="14" height="6" fill="#d5ccb9" />
          </g>
        ))}

        {/* Side windows */}
        {[134, 286].map((x) => (
          <g key={x}>
            <path d={`M${x - 14} 192v-34a14 14 0 0 1 28 0v34Z`} fill="#6c523a" />
            <path d={`M${x - 10} 190v-32a10 10 0 0 1 20 0v32Z`} fill="url(#cg-glass)" />
            <line x1={x} y1="150" x2={x} y2="190" stroke="#6c523a" strokeWidth="1.3" />
            <line x1={x - 10} y1="170" x2={x + 10} y2="170" stroke="#6c523a" strokeWidth="1.3" />
            <rect x={x - 16} y="192" width="32" height="4" fill="#e0d8c8" />
          </g>
        ))}

        {/* Central doorway */}
        <path d="M182 206V176a34 34 0 0 1 68 0v30Z" fill="#dcd4c4" />
        <path d="M186 206V176a30 30 0 0 1 60 0v30Z" fill="#5f4a36" />
        <path d="M194 178a22 22 0 0 1 44 0Z" fill="url(#cg-glass)" />
        <path d="M216 156v22M202 160l8 18M230 160l-8 18M194 170h44" fill="none" stroke="#5f4a36" strokeWidth="1.2" />
        <rect x="194" y="178" width="22" height="28" fill="url(#cg-wood)" />
        <rect x="216" y="178" width="22" height="28" fill="url(#cg-wood)" />
        <line x1="216" y1="178" x2="216" y2="206" stroke="#4f3623" strokeWidth="1.8" />
        <rect x="198" y="182" width="14" height="20" fill="none" stroke="#5a3d27" strokeWidth="1" opacity=".65" />
        <rect x="220" y="182" width="14" height="20" fill="none" stroke="#5a3d27" strokeWidth="1" opacity=".65" />
        <circle cx="212" cy="193" r="1.5" fill="#d8b25e" />
        <circle cx="220" cy="193" r="1.5" fill="#d8b25e" />
        <rect x="210" y="140" width="12" height="10" fill="#efe9db" stroke="#a79f8f" strokeWidth=".8" />

        {/* Wall lamps */}
        {[170, 262].map((x) => (
          <g key={x}>
            <line x1={x} y1="168" x2={x} y2="176" stroke="#5f4a36" strokeWidth="1.4" />
            <rect x={x - 3} y="176" width="6" height="8" rx="1.5" fill="#f7e3b5" stroke="#8a744f" strokeWidth=".8" />
          </g>
        ))}

        {/* Steps */}
        <polygon points="188,206 244,206 252,212 180,212" fill="#ebe3d3" />
        <polygon points="180,212 252,212 262,218 170,218" fill="#d8cfbd" />
      </g>

      <line x1="40" y1="206.5" x2="450" y2="206.5" stroke={INK} strokeWidth=".8" opacity=".3" />
    </svg>
  );
}

export function ChurchVertientes() {
  return (
    <svg
      viewBox="0 0 480 220"
      preserveAspectRatio="xMidYMax meet"
      role="img"
      aria-label="1ra de Vertientes: templo bautista con techo a dos aguas"
    >
      <title>1ra de Vertientes · Templo Bautista de Vertientes, Camagüey</title>
      <defs>
        <linearGradient id="vt-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#faf2e2" />
          <stop offset="1" stopColor="#e4d4b8" />
        </linearGradient>
        <linearGradient id="vt-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c4754d" />
          <stop offset="1" stopColor="#924a2a" />
        </linearGradient>
        <linearGradient id="vt-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b6ccd4" />
          <stop offset="1" stopColor="#516875" />
        </linearGradient>
        <linearGradient id="vt-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a07148" />
          <stop offset="1" stopColor="#714a2e" />
        </linearGradient>
      </defs>

      {/* Sky */}
      <path d="M156 30c7-7 19-5 24 2 7-5 18-3 21 4 8 0 13 4 13 7h-68c0-6 5-10 10-13Z" fill="#fffaf0" opacity=".55" />
      <path d="M376 52c6-5 15-4 19 2 5-4 13-2 15 3 6 0 10 3 10 6h-52c0-5 4-8 8-11Z" fill="#fffaf0" opacity=".45" />
      <path d="M92 54q4-4 8 0M104 50q4-4 8 0" fill="none" stroke="#6f5b47" strokeWidth="1.2" strokeLinecap="round" opacity=".5" />

      {/* Background trees */}
      <g opacity=".85">
        <path d="M30 207V142" stroke="#6c4d35" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="30" cy="128" rx="26" ry="28" fill="#74835f" />
        <ellipse cx="48" cy="142" rx="19" ry="20" fill="#5c6c4b" />
        <ellipse cx="14" cy="146" rx="16" ry="18" fill="#8b9a73" />
        <path d="M456 207V150" stroke="#6c4d35" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="456" cy="138" rx="22" ry="25" fill="#6f7e5b" />
        <ellipse cx="440" cy="150" rx="17" ry="18" fill="#566647" />
      </g>

      {/* Ground shadow */}
      <ellipse cx="240" cy="207" rx="200" ry="6.5" fill="#6b4c30" opacity=".22" />

      {/* Side wings */}
      <g>
        <rect x="80" y="150" width="76" height="56" fill="url(#vt-wall)" />
        <rect x="138" y="150" width="18" height="56" fill="#b4946d" opacity=".35" />
        <line x1="80" y1="160" x2="156" y2="160" stroke="#b59874" strokeWidth=".8" opacity=".5" />
        <line x1="80" y1="170" x2="156" y2="170" stroke="#b59874" strokeWidth=".8" opacity=".5" />
        <line x1="80" y1="180" x2="156" y2="180" stroke="#b59874" strokeWidth=".8" opacity=".5" />
        <line x1="80" y1="190" x2="156" y2="190" stroke="#b59874" strokeWidth=".8" opacity=".5" />
        <polygon points="72,152 100,128 158,128 158,138 104,138 80,158" fill="url(#vt-roof)" stroke="#6e3d26" strokeWidth="1" />
        <path d="M102 200V176a9 9 0 0 1 18 0v24Z" fill="#6a482e" />
        <path d="M105 198V176a6 6 0 0 1 12 0v22Z" fill="url(#vt-glass)" />
        <line x1="111" y1="168" x2="111" y2="198" stroke="#6a482e" strokeWidth="1.2" />

        <rect x="330" y="136" width="76" height="70" fill="url(#vt-wall)" />
        <rect x="388" y="136" width="18" height="70" fill="#b4946d" opacity=".4" />
        <rect x="330" y="136" width="5" height="70" fill="#8f6d4c" opacity=".55" />
        {[148, 160, 172, 184, 196].map((y) => (
          <line key={y} x1="335" y1={y} x2="406" y2={y} stroke="#b59874" strokeWidth=".8" opacity=".5" />
        ))}
        <polygon points="324,138 366,112 414,134 414,144 366,124 330,146" fill="url(#vt-roof)" stroke="#6e3d26" strokeWidth="1" />
        <path d="M354 201V169a10 10 0 0 1 20 0v32Z" fill="#6a482e" />
        <path d="M358 199V169a6 6 0 0 1 12 0v30Z" fill="url(#vt-glass)" />
        <line x1="364" y1="162" x2="364" y2="198" stroke="#6a482e" strokeWidth="1.2" />
        <line x1="358" y1="180" x2="370" y2="180" stroke="#6a482e" strokeWidth="1.2" />
      </g>

      {/* Central nave and gable */}
      <g>
        <rect x="156" y="118" width="168" height="88" fill="url(#vt-wall)" />
        <rect x="300" y="118" width="24" height="88" fill="#b4946d" opacity=".35" />
        <rect x="156" y="118" width="5" height="88" fill="#8f6d4c" opacity=".6" />
        <rect x="319" y="118" width="5" height="88" fill="#8f6d4c" opacity=".6" />
        {[142, 156, 170, 184, 198].map((y) => (
          <line key={y} x1="162" y1={y} x2="318" y2={y} stroke="#b59874" strokeWidth=".8" opacity=".45" />
        ))}
        <polygon points="156,118 240,74 324,118" fill="#f8f0e1" />
        <polygon points="128,121 240,60 352,121 342,128 240,73 138,128" fill="url(#vt-roof)" stroke="#6e3d26" strokeWidth="1.2" />
        <polygon points="128,121 240,60 240,73 138,128" fill="#fff3df" opacity=".09" />

        {/* Bell gable on the ridge */}
        <path d="M224 82V46a16 16 0 0 1 32 0v36Z" fill="#f3ead9" stroke="#a58a68" strokeWidth="1" />
        <path d="M234 76V54a6 6 0 0 1 12 0v22Z" fill="#3e4a4b" />
        <path d="M238 64h4l2 6c0 2-2 3-4 3s-4-1-4-3Z" fill="#c79a4a" />
        <line x1="240" y1="46" x2="240" y2="24" stroke="#6f5330" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="232" y1="32" x2="248" y2="32" stroke="#6f5330" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="240" cy="46" r="2.4" fill="#b98f45" />

        {/* Rose window */}
        <circle cx="240" cy="102" r="10" fill="#fffaf0" stroke="#a58a68" strokeWidth="1.5" />
        <circle cx="240" cy="102" r="7" fill="url(#vt-glass)" />
        <path d="M240 95v14M233 102h14" stroke="#6a482e" strokeWidth="1.2" />

        {/* Central door */}
        <path d="M214 206V172a26 26 0 0 1 52 0v34Z" fill="#5d4029" />
        <path d="M220 172a20 20 0 0 1 40 0Z" fill="url(#vt-glass)" />
        <path d="M240 152v20M228 154l6 18M252 154l-6 18" fill="none" stroke="#5d4029" strokeWidth="1.1" />
        <rect x="220" y="172" width="40" height="34" fill="url(#vt-wood)" />
        <line x1="240" y1="172" x2="240" y2="206" stroke="#4d3322" strokeWidth="1.6" />
        <rect x="224" y="176" width="12" height="25" fill="none" stroke="#5a3d27" strokeWidth="1" opacity=".7" />
        <rect x="244" y="176" width="12" height="25" fill="none" stroke="#5a3d27" strokeWidth="1" opacity=".7" />
        <circle cx="236.5" cy="190" r="1.5" fill="#d8b25e" />
        <circle cx="243.5" cy="190" r="1.5" fill="#d8b25e" />

        {/* Side doors */}
        {[182, 298].map((x) => (
          <g key={x}>
            <path d={`M${x - 12} 206v-32a12 12 0 0 1 24 0v32Z`} fill="#6a482e" />
            <path d={`M${x - 9} 204v-30a9 9 0 0 1 18 0v30Z`} fill="url(#vt-glass)" />
            <line x1={x} y1="164" x2={x} y2="204" stroke="#6a482e" strokeWidth="1.2" />
            <line x1={x - 9} y1="182" x2={x + 9} y2="182" stroke="#6a482e" strokeWidth="1.2" />
          </g>
        ))}

        {/* Steps */}
        <rect x="206" y="204" width="68" height="5" fill="#eadfcb" />
        <rect x="200" y="208" width="80" height="5" fill="#d9c9ad" />
        <rect x="194" y="212" width="92" height="4" fill="#c8b594" />
      </g>

      {/* Shrubs and low wall */}
      <g>
        <ellipse cx="64" cy="204" rx="15" ry="8" fill="#7a8a63" />
        <ellipse cx="50" cy="206" rx="10" ry="5" fill="#64744f" />
        <ellipse cx="424" cy="204" rx="14" ry="8" fill="#74835f" />
        <ellipse cx="440" cy="206" rx="10" ry="5" fill="#5c6c4b" />
        <rect x="56" y="201" width="44" height="7" fill="#d9cbb3" />
        <rect x="56" y="199" width="44" height="2.5" fill="#ebdfca" />
        <rect x="382" y="201" width="46" height="7" fill="#d9cbb3" />
        <rect x="382" y="199" width="46" height="2.5" fill="#ebdfca" />
      </g>
      <line x1="0" y1="206.5" x2="480" y2="206.5" stroke={INK} strokeWidth=".8" opacity=".35" />
    </svg>
  );
}
