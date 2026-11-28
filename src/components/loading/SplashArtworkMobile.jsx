function MobileGate({ flip = false }) {
  return (
    <g transform={flip ? "translate(720 0) scale(-1 1)" : undefined} className="splash-art__gate">
      <path d="M15 930 L15 440 Q15 420 35 420 L125 420 Q145 420 145 440 L145 930Z" fill="url(#mobileWood)" stroke="#EBC28A" strokeWidth="4" />

      <path d="M0 445 L80 355 L160 445 L140 465 L80 400 L20 465Z" fill="url(#mobileWoodLight)" stroke="#F6D7A5" strokeWidth="4" />

      <path d="M20 455 Q80 417 140 455" fill="none" stroke="#FFF0CC" strokeWidth="3" />

      <rect x="31" y="485" width="98" height="390" rx="14" fill="#65442F" stroke="#EAC18B" strokeWidth="3" />

      <rect x="39" y="494" width="82" height="372" rx="10" fill="none" stroke="#C89B6C" strokeWidth="2" />

      <g fill="none" stroke="#F1D2A1" strokeWidth="4" strokeLinecap="round">
        <path d="M80 510 C25 545 139 580 80 620 C22 655 138 692 80 730 C32 770 129 802 80 842" />

        <path d="M76 550 Q38 505 48 528 Q62 540 76 564" />
        <path d="M84 595 Q123 557 109 540 Q96 546 84 579" />

        <path d="M76 656 Q35 612 48 601 Q63 613 76 634" />
        <path d="M84 694 Q123 658 109 639 Q96 651 84 678" />

        <path d="M76 765 Q38 730 49 714 Q64 722 76 745" />
        <path d="M84 804 Q120 770 109 750 Q95 761 84 786" />
      </g>

      <g fill="#EBC18B">
        <circle cx="80" cy="620" r="5" />
        <circle cx="80" cy="730" r="5" />
        <circle cx="80" cy="842" r="5" />
      </g>

      <path d="M5 900 Q80 920 155 900 L170 952 L-10 952Z" fill="#64422E" stroke="#E8B982" strokeWidth="4" />

      <path d="M-10 952 L170 952 L182 976 L-22 976Z" fill="#47362C" stroke="#DDB47D" strokeWidth="3" />
    </g>
  );
}

function MobilePrincess({ x, y, scale = 1, role = "archer" }) {
  const skin = "url(#mobileBronze)";
  const highlight = "#E6C292";

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="splash-art__statue">
      <g className={`splash-art__statue-motion splash-art__mobile-statue--${role}`}>
        {/* Rear silhouette */}
        <path d="M-22 -267 Q-35 -302 0 -316 Q35 -302 22 -267 L28 -225 L-28 -225Z" fill="#49362B" stroke="#BD9164" strokeWidth="3" />

        {/* Traditional bun */}
        <path d="M-22 -296 Q-43 -326 -20 -341 Q0 -351 20 -333 Q42 -314 20 -294 Q0 -306 -22 -296Z" fill="url(#mobileBronzeDark)" stroke={highlight} strokeWidth="3" />

        <path d="M-15 -318 Q0 -337 15 -318 M-22 -304 Q0 -296 22 -304" fill="none" stroke="#F1D3A2" strokeWidth="3" />

        {/* Face */}
        <path d="M-19 -287 Q-25 -270 -19 -247 Q-12 -226 0 -227 Q12 -226 19 -247 Q25 -270 19 -287 Q0 -306 -19 -287Z" fill={skin} stroke="#D7AE7B" strokeWidth="2" />

        <path d="M-11 -264 Q-6 -268 -2 -264 M2 -264 Q6 -268 11 -264" fill="none" stroke="#49382D" strokeWidth="2" strokeLinecap="round" />

        <path d="M-6 -242 Q0 -239 6 -242" fill="none" stroke="#563B2C" strokeWidth="2" />

        {/* Neck */}
        <path d="M-8 -231 L-8 -205 L8 -205 L8 -231Z" fill={skin} stroke="#BC9369" strokeWidth="2" />

        {/* Shoulder */}
        <path d="M-15 -207 Q-43 -204 -49 -174 L-40 -130 Q0 -112 40 -130 L49 -174 Q43 -204 15 -207Z" fill={skin} stroke="#D5AB7A" strokeWidth="3" />

        {/* Arm pose */}
        {role === "archer" && (
          <>
            <path d="M-39 -187 Q-66 -168 -87 -207 L-104 -222" fill="none" stroke={skin} strokeWidth="19" strokeLinecap="round" />

            <path d="M39 -185 Q64 -194 76 -229" fill="none" stroke={skin} strokeWidth="19" strokeLinecap="round" />

            <circle cx="-104" cy="-222" r="9" fill={skin} />
            <circle cx="76" cy="-229" r="9" fill={skin} />

            <path d="M-145 -300 Q-179 -245 -145 -183" fill="none" stroke="#6A472F" strokeWidth="7" strokeLinecap="round" />

            <path d="M-145 -300 Q-119 -242 -145 -183" fill="none" stroke="#E0B881" strokeWidth="2" />

            <path d="M-104 -222 L-145 -241" fill="none" stroke="#E8C28F" strokeWidth="2" />
            <path d="M-145 -241 L-151 -247 L-151 -237Z" fill="#E8C28F" />
          </>
        )}

        {role === "warrior" && (
          <>
            <path d="M-39 -188 Q-69 -164 -90 -131" fill="none" stroke={skin} strokeWidth="20" strokeLinecap="round" />

            <path d="M39 -188 Q60 -215 65 -266 L83 -296" fill="none" stroke={skin} strokeWidth="20" strokeLinecap="round" />

            <circle cx="-90" cy="-131" r="9" fill={skin} />
            <circle cx="83" cy="-296" r="9" fill={skin} />

            <path d="M87 -291 L112 -454" fill="none" stroke="#67452F" strokeWidth="7" strokeLinecap="round" />

            <path d="M112 -454 Q131 -480 130 -500 Q108 -478 101 -455Z" fill="url(#mobileBronzeLight)" stroke="#F1D0A0" strokeWidth="2" />
          </>
        )}

        {role === "scholar" && (
          <>
            <path d="M-39 -188 Q-62 -176 -76 -144" fill="none" stroke={skin} strokeWidth="20" strokeLinecap="round" />

            <path d="M39 -188 Q63 -206 87 -184 L104 -167" fill="none" stroke={skin} strokeWidth="20" strokeLinecap="round" />

            <circle cx="-76" cy="-144" r="9" fill={skin} />
            <circle cx="104" cy="-167" r="9" fill={skin} />

            <path d="M102 -193 L155 -186 L151 -145 L99 -152Z" fill="#775039" stroke="#E9C38D" strokeWidth="3" />

            <path d="M109 -180 L143 -176 M108 -166 L140 -163" fill="none" stroke="#F1D2A1" strokeWidth="2" />
          </>
        )}

        {/* Torso ornaments */}
        <path d="M-33 -183 Q0 -151 33 -183" fill="none" stroke="#E6C798" strokeWidth="3" />

        <path d="M-31 -158 Q0 -138 31 -158" fill="none" stroke="#E6C798" strokeWidth="3" />

        <path d="M-14 -199 Q0 -177 14 -199" fill="none" stroke="#61442F" strokeWidth="3" />

        <circle cx="0" cy="-147" r="5" fill="#EAC48D" />

        {/* Waist belt */}
        <path d="M-39 -132 Q0 -112 39 -132 L43 -114 Q0 -96 -43 -114Z" fill="#61432F" stroke="#E5BE8B" strokeWidth="3" />

        {/* Traditional fabric */}
        <path d="M-42 -116 Q0 -99 42 -116 Q54 -72 62 -3 Q0 15 -62 -3 Q-54 -72 -42 -116Z" fill="url(#mobileBronzeCloth)" stroke="#E3B982" strokeWidth="3" />

        <g fill="none" stroke="#E8C89D" strokeWidth="2.5">
          <path d="M-32 -104 Q-20 -66 -29 -11" />
          <path d="M-12 -104 Q-5 -59 -11 -5" />
          <path d="M12 -104 Q5 -59 11 -5" />
          <path d="M32 -104 Q20 -66 29 -11" />
          <path d="M-53 -54 Q0 -31 53 -54" />
        </g>

        {/* Lower robe border */}
        <path d="M-61 -8 Q0 12 61 -8 L65 7 Q0 31 -65 7Z" fill="#61432F" stroke="#F1D1A0" strokeWidth="3" />

        {/* Carved chest and belt details */}
        <path d="M-23 -177 Q0 -161 23 -177" fill="none" stroke="#6B4B33" strokeWidth="2" />

        <path d="M-18 -116 Q0 -107 18 -116" fill="none" stroke="#F2D5A4" strokeWidth="2" />

        {/* Feet */}
        <path d="M-22 9 L-15 23 L-43 27 L-49 33 L-5 32 L-3 12Z" fill={skin} stroke={highlight} strokeWidth="2" />

        <path d="M22 9 L15 23 L43 27 L49 33 L5 32 L3 12Z" fill={skin} stroke={highlight} strokeWidth="2" />
      </g>
    </g>
  );
}

function MobilePlant({ x, y, color = "#37B89D", scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} className="splash-art__plant-motion">
      <path d="M0 0 Q-7 -62 12 -125" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" />
      <path d="M2 -34 Q-43 -67 -51 -91 Q-12 -91 2 -54Z" fill={color} />
      <path d="M5 -72 Q46 -104 58 -124 Q60 -83 9 -55Z" fill={color} />
      <path d="M9 -104 Q-11 -133 3 -153 Q26 -139 18 -105Z" fill={color} />
    </g>
  );
}

export default function SplashArtworkMobile() {
  return (
    <svg
      className="splash-art splash-art-mobile"
      viewBox="0 0 720 1100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mobileWood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DDB47C" />
          <stop offset="48%" stopColor="#9B673F" />
          <stop offset="100%" stopColor="#50382B" />
        </linearGradient>

        <linearGradient id="mobileWoodLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE6BC" />
          <stop offset="55%" stopColor="#C99A64" />
          <stop offset="100%" stopColor="#825538" />
        </linearGradient>

        <linearGradient id="mobileBronze" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D1B48A" />
          <stop offset="35%" stopColor="#9C7956" />
          <stop offset="70%" stopColor="#684C37" />
          <stop offset="100%" stopColor="#42352D" />
        </linearGradient>

        <linearGradient id="mobileBronzeDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#76553C" />
          <stop offset="100%" stopColor="#302B28" />
        </linearGradient>

        <linearGradient id="mobileBronzeCloth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B38D66" />
          <stop offset="50%" stopColor="#76553C" />
          <stop offset="100%" stopColor="#42352D" />
        </linearGradient>

        <linearGradient id="mobileBronzeLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D9A8" />
          <stop offset="100%" stopColor="#725036" />
        </linearGradient>

        <radialGradient id="mobileGlow">
          <stop offset="0%" stopColor="#A7F4F1" stopOpacity=".45" />
          <stop offset="100%" stopColor="#A7F4F1" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="mobileRay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9FFFA" stopOpacity=".35" />
          <stop offset="100%" stopColor="#D9FFFA" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Ocean light */}
      <g className="splash-art__parallax-back">
        <ellipse cx="360" cy="460" rx="350" ry="430" fill="url(#mobileGlow)" />

        <g className="splash-art__rays">
          <path d="M345 0 L125 930 L310 930Z" fill="url(#mobileRay)" />
          <path d="M365 0 L310 930 L490 930Z" fill="url(#mobileRay)" />
          <path d="M385 0 L530 930 L690 930Z" fill="url(#mobileRay)" />
        </g>

        <g className="splash-art__water-surface">
          <path d="M-20 255 Q180 215 360 252 T740 245" fill="none" stroke="#BCF6ED" strokeWidth="4" opacity=".24" />
          <path d="M-20 277 Q180 240 360 274 T740 267" fill="none" stroke="#BCF6ED" strokeWidth="2" opacity=".17" />
        </g>

        <g className="splash-art__bubble">
          <circle cx="150" cy="430" r="6" fill="none" stroke="#C8FFF3" strokeWidth="2" opacity=".55" />
          <circle cx="570" cy="510" r="9" fill="none" stroke="#C8FFF3" strokeWidth="2" opacity=".55" />
        </g>

        <g className="splash-art__bubble splash-art__bubble--two">
          <circle cx="225" cy="640" r="5" fill="none" stroke="#C8FFF3" strokeWidth="2" opacity=".55" />
          <circle cx="500" cy="710" r="7" fill="none" stroke="#C8FFF3" strokeWidth="2" opacity=".55" />
        </g>

        <g className="splash-art__fish-motion">
          <path d="M120 535 Q140 511 169 535 Q140 559 120 535Z" fill="#B7EEE7" />
          <path d="M123 535 L106 520 L108 535 L106 550Z" fill="#B7EEE7" />
          <circle cx="158" cy="532" r="2.5" fill="#07536A" />
        </g>

        <g className="splash-art__fish-motion" style={{ animationDelay: "-3s" }}>
          <path d="M540 660 Q560 636 589 660 Q560 684 540 660Z" fill="#B7EEE7" />
          <path d="M543 660 L526 645 L528 660 L526 675Z" fill="#B7EEE7" />
          <circle cx="578" cy="657" r="2.5" fill="#07536A" />
        </g>

        <path
          d="M0 875 Q140 823 245 868 T470 858 T720 863 L720 1100 L0 1100Z"
          fill="#075568"
          opacity=".7"
        />
      </g>

      {/* Main gate */}
      <g className="splash-art__parallax-mid">
        <path
          d="M126 905 L126 465 Q360 210 594 465 L594 905"
          fill="none"
          stroke="#593B2B"
          strokeWidth="42"
          strokeLinecap="round"
        />

        <path
          d="M126 905 L126 465 Q360 210 594 465 L594 905"
          fill="none"
          stroke="url(#mobileWood)"
          strokeWidth="30"
          strokeLinecap="round"
        />

        <path
          d="M126 905 L126 465 Q360 210 594 465 L594 905"
          fill="none"
          stroke="#E9C58F"
          strokeWidth="4"
          strokeLinecap="round"
        />

        <path
          d="M153 895 L153 470 Q360 259 567 470 L567 895"
          fill="none"
          stroke="#F3D6A7"
          strokeWidth="2"
          strokeDasharray="3 10"
          opacity=".65"
        />

        <g className="splash-art__arch-ornament">
          <path d="M250 286 Q360 200 470 286" fill="none" stroke="#F7D8AA" strokeWidth="3" />
          <path d="M280 300 Q360 240 440 300" fill="none" stroke="#DDB17A" strokeWidth="2" />
          <path d="M360 282 Q325 253 342 232 Q360 241 360 260 Q380 232 396 248 Q397 268 360 282Z" fill="url(#mobileWoodLight)" stroke="#F2D3A4" strokeWidth="2" />
        </g>

        <MobileGate />
        <MobileGate flip />
      </g>

      {/* Three statues */}
      <g className="splash-art__parallax-figures">
        <ellipse cx="360" cy="817" rx="190" ry="18" fill="#032F3D" opacity=".25" />

        <g className="splash-art__pedestal">
          <path d="M195 775 Q360 742 525 775 L558 835 Q360 873 162 835Z" fill="#735139" stroke="#E9BD82" strokeWidth="4" />
          <path d="M162 835 Q360 873 558 835 L572 860 Q360 900 148 860Z" fill="#4D382C" stroke="#DDB780" strokeWidth="3" />
          <path d="M192 794 Q360 829 528 794" fill="none" stroke="#F0D1A0" strokeWidth="3" />
          <path d="M168 843 Q360 880 552 843" fill="none" stroke="#CFA16B" strokeWidth="3" />
          <circle cx="360" cy="822" r="8" fill="#E3BC8A" />
        </g>

        <MobilePrincess x={254} y={778} scale={0.77} role="archer" />
        <MobilePrincess x={360} y={783} scale={0.88} role="warrior" />
        <MobilePrincess x={466} y={778} scale={0.77} role="scholar" />
      </g>

      {/* Foreground coral */}
      <g className="splash-art__parallax-front">
        <g className="splash-art__coral">
          <path d="M0 1100 Q35 1035 25 966 M35 1100 Q82 1020 78 965 M25 1047 Q-5 1020 3 995 M38 1025 Q75 985 98 970" fill="none" stroke="#F17F7F" strokeWidth="19" strokeLinecap="round" />

          <path d="M720 1100 Q685 1035 695 966 M685 1100 Q638 1020 642 965 M695 1047 Q725 1020 717 995 M682 1025 Q645 985 622 970" fill="none" stroke="#F17F7F" strokeWidth="19" strokeLinecap="round" />
        </g>

        <MobilePlant x={100} y={1090} scale={0.85} />
        <MobilePlant x={620} y={1090} scale={0.85} />
      </g>
    </svg>
  );
}