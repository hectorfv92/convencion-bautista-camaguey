/* Code-drawn recreations of the three main Baptist churches of Camagüey.
   Based on researched entries:
   - 1ra de Céspedes: wooden temple with two towers (Céspedes, Camagüey; Baptist work since 1905).
   - 1ra de Camagüey: stone façade with arched window and tower (General Gómez #451; temple dedicated 17 July 1904).
   - 1ra de Vertientes: plain gabled temple with side wings (Vertientes, Camagüey). */

export function ChurchCespedes() {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" role="img" aria-label="1ra de Céspedes: templo bautista de madera con dos torres">
      <title>1ra de Céspedes · Iglesia Bautista de Céspedes, Camagüey</title>
      <ellipse cx="200" cy="193" rx="150" ry="8" fill="#b79e82" opacity=".35" />
      <rect x="118" y="98" width="164" height="92" fill="#d8d2c6" />
      <polygon points="108,100 200,52 292,100" fill="#8f5a45" stroke="#6f4434" strokeWidth="2" />
      {[114, 130, 146, 162, 178].map((y) => (
        <line key={y} x1="120" y1={y} x2="280" y2={y} stroke="#bdb3a2" strokeWidth="1.5" />
      ))}
      <rect x="66" y="76" width="60" height="114" fill="#cdd5d3" />
      <polygon points="60,78 96,36 132,78" fill="#8f5a45" />
      <line x1="96" y1="36" x2="96" y2="22" stroke="#5a4433" strokeWidth="2.5" />
      <line x1="89" y1="28" x2="103" y2="28" stroke="#5a4433" strokeWidth="2.5" />
      <rect x="84" y="86" width="24" height="30" rx="12" fill="#55616c" />
      {[94, 101, 108].map((y) => (
        <line key={y} x1="86" y1={y} x2="106" y2={y} stroke="#cdd5d3" strokeWidth="1.6" />
      ))}
      <rect x="272" y="64" width="64" height="126" fill="#c6cfce" />
      <polygon points="266,66 304,22 342,66" fill="#8f5a45" />
      <line x1="304" y1="22" x2="304" y2="8" stroke="#5a4433" strokeWidth="2.5" />
      <line x1="297" y1="14" x2="311" y2="14" stroke="#5a4433" strokeWidth="2.5" />
      <rect x="291" y="74" width="26" height="34" rx="13" fill="#55616c" />
      {[83, 91, 99].map((y) => (
        <line key={y} x1="293" y1={y} x2="315" y2={y} stroke="#c6cfce" strokeWidth="1.6" />
      ))}
      <rect x="122" y="140" width="156" height="50" fill="#f2eee6" />
      {[152, 200, 248].map((x) => (
        <path key={x} d={`M${x - 20} 188 V162 A20 20 0 0 1 ${x + 20} 162 V188 Z`} fill="#4a5866" />
      ))}
      <rect x="40" y="184" width="320" height="12" fill="#f7f4ee" />
      {[56, 92, 128, 164, 200, 236, 272, 308, 344].map((x) => (
        <rect key={x} x={x} y="176" width="4" height="20" fill="#ece6dc" />
      ))}
    </svg>
  );
}

export function ChurchCamaguey() {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" role="img" aria-label="1ra de Camagüey: templo bautista de piedra con fachada clásica">
      <title>1ra de Camagüey · I Iglesia Bautista de Camagüey, General Gómez #451</title>
      <ellipse cx="205" cy="194" rx="160" ry="8" fill="#b79e82" opacity=".35" />
      <rect x="300" y="48" width="56" height="142" fill="#bdb7aa" />
      <rect x="294" y="40" width="68" height="10" fill="#d6d0c4" />
      {[300, 312, 324, 336, 348].map((x) => (
        <rect key={x} x={x} y="31" width="7" height="10" fill="#d6d0c4" />
      ))}
      <rect x="316" y="62" width="24" height="32" rx="12" fill="#7f8991" />
      <line x1="300" y1="110" x2="356" y2="110" stroke="#a39c8e" strokeWidth="2" />
      <line x1="300" y1="118" x2="356" y2="118" stroke="#a39c8e" strokeWidth="2" />
      <polygon points="92,70 200,26 308,70" fill="#d5d0c5" stroke="#a8a091" strokeWidth="2" />
      <rect x="96" y="70" width="208" height="120" fill="#c9c3b6" />
      <polygon points="90,74 200,24 310,74 310,82 200,34 90,82" fill="#e1dcd2" />
      <line x1="200" y1="26" x2="200" y2="8" stroke="#7a6448" strokeWidth="3" />
      <line x1="192" y1="14" x2="208" y2="14" stroke="#7a6448" strokeWidth="3" />
      <circle cx="200" cy="56" r="8" fill="#8d98a1" stroke="#a8a091" strokeWidth="2" />
      <path d="M170 172 V112 A30 30 0 0 1 230 112 V172 Z" fill="#6f4a33" />
      <path d="M178 166 V114 A22 22 0 0 1 222 114 V166 Z" fill="#9db8c7" />
      <line x1="200" y1="92" x2="200" y2="166" stroke="#6f4a33" strokeWidth="3" />
      {[118, 138, 158].map((y) => (
        <line key={y} x1="178" y1={y} x2="222" y2={y} stroke="#6f4a33" strokeWidth="2" />
      ))}
      <path d="M118 172 V132 A12 12 0 0 1 142 132 V172 Z" fill="#6f4a33" />
      <path d="M122 166 V134 A8 8 0 0 1 138 134 V166 Z" fill="#9db8c7" />
      <path d="M256 172 V132 A12 12 0 0 1 280 132 V172 Z" fill="#6f4a33" />
      <path d="M260 166 V134 A8 8 0 0 1 276 134 V166 Z" fill="#9db8c7" />
      <path d="M248 190 V176 A10 10 0 0 1 268 176 V190 Z" fill="#5a3b28" />
      <rect x="96" y="176" width="260" height="14" fill="#aaa294" />
      <rect x="86" y="189" width="276" height="6" fill="#989083" />
    </svg>
  );
}

export function ChurchVertientes() {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet" role="img" aria-label="1ra de Vertientes: templo bautista con techo a dos aguas">
      <title>1ra de Vertientes · Templo Bautista de Vertientes, Camagüey</title>
      <ellipse cx="200" cy="194" rx="160" ry="8" fill="#b79e82" opacity=".35" />
      <rect x="78" y="128" width="52" height="62" fill="#e7ddcb" />
      <polygon points="72,130 104,106 136,130" fill="#9a573c" />
      <rect x="270" y="122" width="56" height="68" fill="#e7ddcb" />
      <polygon points="264,124 298,98 332,124" fill="#9a573c" />
      <rect x="112" y="96" width="176" height="94" fill="#f1e8d8" />
      <polygon points="96,100 200,46 304,100" fill="#a65a3d" stroke="#7f442e" strokeWidth="2" />
      <line x1="200" y1="46" x2="200" y2="18" stroke="#6b4a33" strokeWidth="3" />
      <line x1="190" y1="26" x2="210" y2="26" stroke="#6b4a33" strokeWidth="3" />
      <path d="M186 92 V78 A14 14 0 0 1 214 78 V92 Z" fill="#7d8890" />
      <rect x="196" y="76" width="8" height="8" rx="4" fill="#d8b25e" />
      {[134, 252].map((x) => (
        <g key={x}>
          <path d={`M${x} 164 V134 A11 11 0 0 1 ${x + 22} 134 V164 Z`} fill="#6b4a33" />
          <path d={`M${x + 4} 158 V136 A7 7 0 0 1 ${x + 18} 136 V158 Z`} fill="#9db8c7" />
        </g>
      ))}
      <path d="M176 190 V142 A24 24 0 0 1 224 142 V190 Z" fill="#6b4a33" />
      <path d="M182 186 V144 A18 18 0 0 1 218 144 V186 Z" fill="#8a5d3e" />
      <line x1="200" y1="127" x2="200" y2="186" stroke="#5a3b28" strokeWidth="2.5" />
      <rect x="168" y="188" width="64" height="5" fill="#cfc5b3" />
      <rect x="40" y="190" width="320" height="6" fill="#f6f1e8" />
      {[52, 96, 140, 184, 228, 272, 316].map((x) => (
        <rect key={x} x={x} y="184" width="5" height="12" fill="#e7dfd1" />
      ))}
    </svg>
  );
}
