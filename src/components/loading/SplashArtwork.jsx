function PrincessFigure({ x, y, scale = 1, pose = "center" }) {
  const isArcher = pose === "archer";
  const isWarrior = pose === "warrior";
  const isScholar = pose === "scholar";

  const skin = "url(#bronzeSkin)";
  const dark = "#49372E";
  const highlight = "#D6A979";
  const shadow = "#63432F";

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="splash-art__statue-motion">

        {/* Monument shadow */}
        <ellipse cx="0" cy="10" rx="55" ry="8" fill="#092E38" opacity=".3" />

        {/* Hair and traditional bun */}
        <path
          d="M-23 -285 Q-34 -321 0 -330 Q34 -321 23 -285 L31 -230 L-30 -230Z"
          fill={dark}
          stroke={highlight}
          strokeWidth="2.5"
        />

        <path
          d="M-19 -307 Q-34 -326 -16 -344 Q2 -353 17 -337 Q34 -322 17 -307 Q0 -315 -19 -307Z"
          fill="url(#bronzeDark)"
          stroke={highlight}
          strokeWidth="2.5"
        />

        <path
          d="M-14 -322 Q0 -339 14 -322 M-20 -308 Q0 -298 20 -308"
          fill="none"
          stroke="#D8AE7B"
          strokeWidth="2"
        />

        {/* Face */}
        <path
          d="M-20 -292 Q-26 -273 -20 -250 Q-14 -232 0 -230 Q14 -232 20 -250 Q26 -273 20 -292 Q0 -311 -20 -292Z"
          fill={skin}
          stroke={highlight}
          strokeWidth="2"
        />

        {/* Face details */}
        <path
          d="M-12 -270 Q-7 -274 -3 -270 M3 -270 Q7 -274 12 -270"
          fill="none"
          stroke="#47362B"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <path
          d="M0 -267 L-2 -256 L2 -253"
          fill="none"
          stroke={shadow}
          strokeWidth="1.5"
        />

        <path
          d="M-7 -245 Q0 -242 7 -245"
          fill="none"
          stroke="#59402F"
          strokeWidth="2"
        />

        {/* Neck */}
        <path
          d="M-8 -235 L-8 -209 L8 -209 L8 -235"
          fill={skin}
          stroke={highlight}
          strokeWidth="1.5"
        />

        {/* Traditional upper garment */}
        <path
          d="M-13 -211 Q-39 -207 -45 -176 L-38 -132 Q0 -119 38 -132 L45 -176 Q39 -207 13 -211Z"
          fill={skin}
          stroke={highlight}
          strokeWidth="3"
        />

        {/* Shoulder and chest structure */}
        <path
          d="M-39 -193 Q0 -164 39 -193"
          fill="none"
          stroke="#E3BC8C"
          strokeWidth="3"
        />

        <path
          d="M-27 -177 Q0 -155 27 -177"
          fill="none"
          stroke={shadow}
          strokeWidth="2"
        />

        <path
          d="M-28 -154 Q0 -137 28 -154"
          fill="none"
          stroke="#E6C397"
          strokeWidth="2"
        />

        {/* Traditional waist belt */}
        <path
          d="M-39 -134 Q0 -118 39 -134 L43 -120 Q0 -102 -43 -120Z"
          fill="#765039"
          stroke={highlight}
          strokeWidth="2"
        />

        {/* Lower garment */}
        <path
          d="M-41 -121 Q0 -103 41 -121 Q54 -72 61 -7 Q0 12 -61 -7 Q-54 -72 -41 -121Z"
          fill="url(#bronzeCloth)"
          stroke={highlight}
          strokeWidth="3"
        />

        {/* Cloth folds */}
        <g fill="none" stroke="#E2BB89" strokeWidth="2" opacity=".85">
          <path d="M-29 -108 Q-18 -72 -26 -15" />
          <path d="M-10 -108 Q-4 -65 -10 -8" />
          <path d="M10 -108 Q4 -65 10 -8" />
          <path d="M29 -108 Q18 -72 26 -15" />
        </g>

        {/* Waist ornament */}
        <path
          d="M-38 -88 Q0 -69 38 -88"
          fill="none"
          stroke="#F0D0A0"
          strokeWidth="3"
        />

        {/* Legs */}
        <path
          d="M-29 -8 L-25 18 L-7 18 L-4 -5Z"
          fill={skin}
          stroke={highlight}
          strokeWidth="2"
        />

        <path
          d="M29 -8 L25 18 L7 18 L4 -5Z"
          fill={skin}
          stroke={highlight}
          strokeWidth="2"
        />

        {/* Pose-specific arms and props */}
        {isArcher && (
          <g className="splash-art__pose-archer">
            {/* Drawing arm */}
            <path
              d="M-38 -190 Q-69 -184 -91 -220 L-110 -239"
              fill="none"
              stroke={skin}
              strokeWidth="21"
              strokeLinecap="round"
            />

            {/* Bow arm */}
            <path
              d="M38 -190 Q68 -205 88 -240 L106 -260"
              fill="none"
              stroke={skin}
              strokeWidth="20"
              strokeLinecap="round"
            />

            {/* Bow */}
            <path
              d="M-137 -308 Q-166 -251 -137 -190"
              fill="none"
              stroke="#5D402D"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M-137 -308 Q-118 -252 -137 -190"
              fill="none"
              stroke="#D7AD7B"
              strokeWidth="2"
            />

            {/* Bowstring */}
            <path
              d="M-137 -308 L-110 -239 L-137 -190"
              fill="none"
              stroke="#F4D5A6"
              strokeWidth="1.5"
            />

            {/* Hand */}
            <circle cx="-110" cy="-239" r="9" fill={skin} stroke={highlight} strokeWidth="2" />
            <circle cx="106" cy="-260" r="9" fill={skin} stroke={highlight} strokeWidth="2" />

            {/* Arrow */}
            <path
              d="M-110 -239 L-137 -245"
              stroke="#D6B181"
              strokeWidth="3"
            />

            <path
              d="M-137 -245 L-145 -251 L-145 -239Z"
              fill="#D9B57E"
            />
          </g>
        )}

        {isWarrior && (
          <g className="splash-art__pose-warrior">
            {/* Lower arm */}
            <path
              d="M-38 -190 Q-70 -170 -89 -135 L-98 -111"
              fill="none"
              stroke={skin}
              strokeWidth="21"
              strokeLinecap="round"
            />

            {/* Raised arm */}
            <path
              d="M38 -190 Q63 -211 72 -253 L88 -290"
              fill="none"
              stroke={skin}
              strokeWidth="21"
              strokeLinecap="round"
            />

            <circle cx="-98" cy="-111" r="9" fill={skin} stroke={highlight} strokeWidth="2" />
            <circle cx="88" cy="-290" r="9" fill={skin} stroke={highlight} strokeWidth="2" />

            {/* Spear */}
            <path
              d="M91 -292 L117 -435"
              fill="none"
              stroke="#66432D"
              strokeWidth="7"
              strokeLinecap="round"
            />

            <path
              d="M117 -435 Q130 -455 128 -477 Q112 -466 106 -444Z"
              fill="url(#bronzeLight)"
              stroke="#F0D2A0"
              strokeWidth="2"
            />

            <path
              d="M91 -292 L117 -435"
              fill="none"
              stroke="#E3B67B"
              strokeWidth="2"
            />
          </g>
        )}

        {isScholar && (
          <g className="splash-art__pose-scholar">
            {/* Supporting arm */}
            <path
              d="M-38 -190 Q-68 -177 -82 -143 L-89 -121"
              fill="none"
              stroke={skin}
              strokeWidth="21"
              strokeLinecap="round"
            />

            {/* Extended arm */}
            <path
              d="M38 -190 Q69 -205 91 -184 L111 -169"
              fill="none"
              stroke={skin}
              strokeWidth="21"
              strokeLinecap="round"
            />

            <circle cx="-89" cy="-121" r="9" fill={skin} stroke={highlight} strokeWidth="2" />
            <circle cx="111" cy="-169" r="9" fill={skin} stroke={highlight} strokeWidth="2" />

            {/* Traditional tablet */}
            <path
              d="M105 -198 L151 -194 L151 -149 L105 -153Z"
              fill="#725039"
              stroke="#EAC18A"
              strokeWidth="3"
            />

            <path
              d="M113 -188 L143 -185 M113 -175 L143 -172 M113 -163 L135 -161"
              fill="none"
              stroke="#F2D5A8"
              strokeWidth="2"
            />
          </g>
        )}

        {/* Sculpted garment highlight */}
        <path
          d="M-37 -117 Q0 -102 37 -117"
          fill="none"
          stroke="#F3D6A6"
          strokeWidth="2"
          opacity=".8"
        />
      </g>
    </g>
  );
}

function CarvedGate({ flip = false }) {
  return (
    <g
      transform={flip ? "translate(1440 0) scale(-1 1)" : undefined}
      className="splash-art__gate"
    >
      <g className="splash-art__gate-motion">
        {/* Main pillar */}
        <path
          d="M105 744 L105 278 Q105 248 137 248 L235 248 Q267 248 267 278 L267 744Z"
          fill="url(#wood)"
          stroke="#E9BD82"
          strokeWidth="5"
        />

        {/* Inner carved pillar border */}
        <path
          d="M124 727 L124 280 Q124 267 140 267 L232 267 Q248 267 248 280 L248 727Z"
          fill="none"
          stroke="#F8D8A6"
          strokeWidth="3"
        />

        {/* Architectural roof */}
        <path
          d="M81 282 L185 184 L291 282 L266 304 L185 232 L106 304Z"
          fill="url(#woodLight)"
          stroke="#F7D7A3"
          strokeWidth="5"
          strokeLinejoin="round"
        />

        <path
          d="M96 272 Q185 227 276 272"
          fill="none"
          stroke="#87502F"
          strokeWidth="5"
        />

        <path
          d="M115 252 Q185 219 255 252"
          fill="none"
          stroke="#FFF0CC"
          strokeWidth="3"
        />

        {/* Roof crown */}
        <path
          d="M157 207 Q140 168 169 157 Q184 151 185 180 Q205 147 222 170 Q236 192 212 211"
          fill="url(#wood)"
          stroke="#F8D9A6"
          strokeWidth="4"
        />

        <circle cx="185" cy="176" r="8" fill="#F8DEAC" />
        <circle cx="153" cy="200" r="5" fill="#E9B778" />
        <circle cx="217" cy="200" r="5" fill="#E9B778" />

        {/* Capital details */}
        <path
          d="M96 306 Q185 329 276 306"
          fill="none"
          stroke="#70452D"
          strokeWidth="10"
        />

        <path
          d="M104 316 Q185 338 268 316"
          fill="none"
          stroke="#F2CD99"
          strokeWidth="3"
        />

        {/* Carving panel */}
        <rect
          x="140"
          y="346"
          width="90"
          height="335"
          rx="15"
          fill="#71432B"
          stroke="#EAC18B"
          strokeWidth="3"
        />

        <rect
          x="148"
          y="355"
          width="74"
          height="317"
          rx="10"
          fill="none"
          stroke="#C9955E"
          strokeWidth="2"
        />

        {/* Main floral scrollwork */}
        <g
          fill="none"
          stroke="#F6D5A1"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="splash-art__carving-lines"
        >
          <path d="M185 374 C135 411 231 435 185 471 C139 509 231 530 185 572 C150 603 220 631 185 653" />

          <path d="M181 410 Q138 368 154 391 Q172 410 181 426" />
          <path d="M190 444 Q234 407 217 392 Q202 386 190 420" />

          <path d="M181 496 Q137 456 153 443 Q172 444 181 477" />
          <path d="M190 531 Q235 495 217 477 Q203 471 190 508" />

          <path d="M181 594 Q140 562 155 548 Q174 552 181 579" />
          <path d="M190 625 Q232 591 216 575 Q203 569 190 604" />
        </g>

        {/* Carving leaf veins */}
        <g
          fill="none"
          stroke="#DFAF75"
          strokeWidth="2"
          opacity=".85"
        >
          <path d="M155 391 Q164 394 173 410 M217 392 Q210 404 199 416" />
          <path d="M154 443 Q165 453 175 469 M217 477 Q207 488 198 499" />
          <path d="M155 548 Q165 557 175 575 M216 575 Q206 588 198 596" />
        </g>

        {/* Small carved flowers */}
        <g fill="#F5D7A8" stroke="#9A633E" strokeWidth="1.5">
          <circle cx="185" cy="340" r="5" />
          <circle cx="185" cy="490" r="5" />
          <circle cx="185" cy="635" r="5" />
        </g>

        {/* Base ornaments */}
        <path
          d="M105 690 Q185 715 267 690 L283 760 L89 760Z"
          fill="#65402B"
          stroke="#E9BE83"
          strokeWidth="5"
        />

        <path
          d="M105 704 Q185 730 267 704"
          fill="none"
          stroke="#F6D8A6"
          strokeWidth="4"
        />

        <path
          d="M95 744 Q185 771 277 744"
          fill="none"
          stroke="#C9955E"
          strokeWidth="4"
        />

        <path
          d="M88 760 L282 760 L298 784 L72 784Z"
          fill="#54392C"
          stroke="#EBC48D"
          strokeWidth="4"
        />

        <path
          d="M105 773 Q185 791 265 773"
          fill="none"
          stroke="#F6D8A6"
          strokeWidth="3"
        />

        {/* Wood grain highlights */}
        <path
          d="M116 382 Q122 490 116 630 M255 390 Q261 500 255 620"
          fill="none"
          stroke="#F8DDB4"
          strokeWidth="2"
          opacity=".28"
        />
      </g>
    </g>
  );
}

function ReefPlant({ x, y, scale = 1, color = "#45C6AD" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="splash-art__plant-motion">
        <path
          d="M0 0 C-8 -55 -4 -105 18 -150"
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
        />

        <path
          d="M-2 -43 Q-52 -64 -61 -101 Q-17 -104 1 -69"
          fill={color}
          opacity=".9"
        />

        <path
          d="M6 -77 Q38 -119 70 -115 Q61 -73 8 -58"
          fill={color}
          opacity=".85"
        />

        <path
          d="M8 -110 Q-14 -144 -3 -174 Q23 -154 18 -116"
          fill={color}
        />

        <path
          d="M-40 -76 Q-55 -86 -58 -100"
          fill="none"
          stroke="#B7F3E0"
          strokeWidth="2"
          opacity=".6"
        />
      </g>
    </g>
  );
}

function Fish({ x, y, scale = 1, color = "#B5ECE4", delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g
        className="splash-art__fish-motion"
        style={{ animationDelay: `${delay}s` }}
      >
        <path
          d="M-30 0 Q-10 -24 22 -5 Q31 0 22 5 Q-10 24 -30 0Z"
          fill={color}
        />

        <path
          d="M-28 0 L-45 -15 L-41 0 L-45 15Z"
          fill={color}
        />

        <path
          d="M-1 -12 L8 -25 L15 -10"
          fill={color}
          opacity=".8"
        />

        <path
          d="M-1 12 L8 25 L15 10"
          fill={color}
          opacity=".8"
        />

        <circle cx="17" cy="-2" r="2.5" fill="#07536A" />
      </g>
    </g>
  );
}

export default function SplashArtwork() {
  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const svg = event.currentTarget;
    const bounds = svg.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    svg.style.setProperty("--parallax-back-x", `${x * -5}px`);
    svg.style.setProperty("--parallax-back-y", `${y * -4}px`);

    svg.style.setProperty("--parallax-mid-x", `${x * -11}px`);
    svg.style.setProperty("--parallax-mid-y", `${y * -8}px`);

    svg.style.setProperty("--parallax-front-x", `${x * -17}px`);
    svg.style.setProperty("--parallax-front-y", `${y * -10}px`);
  };

  const resetPointer = (event) => {
    const svg = event.currentTarget;

    svg.style.setProperty("--parallax-back-x", "0px");
    svg.style.setProperty("--parallax-back-y", "0px");

    svg.style.setProperty("--parallax-mid-x", "0px");
    svg.style.setProperty("--parallax-mid-y", "0px");

    svg.style.setProperty("--parallax-front-x", "0px");
    svg.style.setProperty("--parallax-front-y", "0px");
  };

  return (
    <svg
      className="splash-art"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Gerbang ukiran Jepara dengan tiga patung putri di tengah lanskap terumbu karang bawah laut"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <defs>
        {/* Wood materials */}
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E9C18A" />
          <stop offset="35%" stopColor="#C18A55" />
          <stop offset="70%" stopColor="#96603A" />
          <stop offset="100%" stopColor="#593A2C" />
        </linearGradient>

        <linearGradient id="woodLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE5B5" />
          <stop offset="45%" stopColor="#DDAE75" />
          <stop offset="100%" stopColor="#9D6540" />
        </linearGradient>

        <linearGradient id="goldCarving" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF1CD" />
          <stop offset="50%" stopColor="#EAC18C" />
          <stop offset="100%" stopColor="#B47A4B" />
        </linearGradient>

        <linearGradient id="coralGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFB18E" />
          <stop offset="100%" stopColor="#EC6E75" />
        </linearGradient>

        {/* Ocean illumination */}
        <radialGradient id="oceanGlow">
          <stop offset="0%" stopColor="#A7F4F1" stopOpacity=".52" />
          <stop offset="60%" stopColor="#56DCE0" stopOpacity=".15" />
          <stop offset="100%" stopColor="#A7F4F1" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="waterRay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9FFFA" stopOpacity=".4" />
          <stop offset="100%" stopColor="#D9FFFA" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="waterSurface" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D7FFFF" stopOpacity=".25" />
          <stop offset="100%" stopColor="#D7FFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="bronzeSkin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D0B38A" />
          <stop offset="28%" stopColor="#9C7956" />
          <stop offset="62%" stopColor="#74523C" />
          <stop offset="100%" stopColor="#49382D" />
        </linearGradient>

        <linearGradient id="bronzeDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#76553C" />
          <stop offset="55%" stopColor="#49372D" />
          <stop offset="100%" stopColor="#302B28" />
        </linearGradient>

        <linearGradient id="bronzeCloth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B38D66" />
          <stop offset="45%" stopColor="#856344" />
          <stop offset="100%" stopColor="#4D3A2F" />
        </linearGradient>

        <linearGradient id="bronzeLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5D9A8" />
          <stop offset="50%" stopColor="#B68B5C" />
          <stop offset="100%" stopColor="#725036" />
        </linearGradient>

        <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="38" />
        </filter>

        <filter id="woodShadow" x="-30%" y="-30%" width="160%" height="170%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="10" result="blur" />
          <feOffset dy="10" result="offset" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".28" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <pattern id="woodGrain" width="75" height="90" patternUnits="userSpaceOnUse">
          <path
            d="M12 0 Q34 40 12 90 M45 0 Q65 45 45 90"
            fill="none"
            stroke="#FFE6BE"
            strokeOpacity=".12"
            strokeWidth="2"
          />
        </pattern>

        <pattern id="waterSpeckles" width="55" height="55" patternUnits="userSpaceOnUse">
          <circle cx="8" cy="12" r="1.5" fill="#D4FFF5" opacity=".3" />
          <circle cx="36" cy="35" r="2" fill="#D4FFF5" opacity=".2" />
        </pattern>
      </defs>

      {/* Deep ocean glow */}
      <g className="splash-art__parallax-back">
        <ellipse
          cx="720"
          cy="470"
          rx="530"
          ry="430"
          fill="url(#oceanGlow)"
          filter="url(#softGlow)"
        />

        <rect
          x="0"
          y="0"
          width="1440"
          height="900"
          fill="url(#waterSpeckles)"
          opacity=".35"
        />

        {/* Sunlight from the surface */}
        <g className="splash-art__rays">
          <path d="M680 0 L500 730 L640 730Z" fill="url(#waterRay)" />
          <path d="M720 0 L680 730 L860 730Z" fill="url(#waterRay)" />
          <path d="M750 0 L910 730 L1080 730Z" fill="url(#waterRay)" />
          <path d="M770 0 L1120 650 L1210 650Z" fill="url(#waterRay)" />
          <path d="M640 0 L340 650 L440 650Z" fill="url(#waterRay)" />
        </g>

        {/* Caustic surface */}
        <g className="splash-art__water-surface">
          <path
            d="M-20 110 Q180 55 380 105 T780 100 T1180 105 T1480 85"
            fill="none"
            stroke="#C7FFF7"
            strokeWidth="5"
            strokeOpacity=".23"
          />

          <path
            d="M-20 137 Q180 86 380 130 T780 125 T1180 132 T1480 111"
            fill="none"
            stroke="#C7FFF7"
            strokeWidth="3"
            strokeOpacity=".15"
          />

          <path
            d="M-20 163 Q180 125 380 155 T780 152 T1180 158 T1480 140"
            fill="none"
            stroke="#C7FFF7"
            strokeWidth="2"
            strokeOpacity=".1"
          />
        </g>

        {/* Distant underwater silhouettes */}
        <g className="splash-art__distant-reef">
          <path
            d="M0 700 Q90 624 160 690 Q220 610 290 685 Q350 620 420 704 L420 900 L0 900Z"
            fill="#126B78"
            opacity=".65"
          />

          <path
            d="M1440 690 Q1355 615 1290 680 Q1220 604 1150 680 Q1080 620 1015 700 L1015 900 L1440 900Z"
            fill="#126B78"
            opacity=".65"
          />
        </g>

        {/* Swimming fish */}
        <Fish x={270} y={432} scale={1.05} delay={0} />
        <Fish x={1090} y={490} scale={0.8} color="#D4F4DA" delay={-2} />
        <Fish x={410} y={580} scale={0.65} delay={-3} />
        <Fish x={1015} y={365} scale={0.9} color="#B2E9E8" delay={-4} />

        {/* Small fish school */}
        <g transform="translate(1140 585)" opacity=".7">
          <Fish x={0} y={0} scale={0.35} delay={-1} />
          <Fish x={45} y={-20} scale={0.3} delay={-2} />
          <Fish x={75} y={12} scale={0.25} delay={-3} />
        </g>

        {/* Underwater floating bubbles */}
        <g fill="#D0FFF5">
          <circle className="splash-art__bubble" cx="360" cy="370" r="7" opacity=".5" />
          <circle className="splash-art__bubble splash-art__bubble--two" cx="1050" cy="320" r="11" opacity=".55" />
          <circle className="splash-art__bubble splash-art__bubble--three" cx="1190" cy="500" r="6" opacity=".65" />
          <circle className="splash-art__bubble splash-art__bubble--four" cx="260" cy="530" r="9" opacity=".45" />
          <circle className="splash-art__bubble splash-art__bubble--five" cx="920" cy="430" r="5" opacity=".6" />
          <circle className="splash-art__bubble" cx="530" cy="285" r="4" opacity=".45" />
          <circle className="splash-art__bubble splash-art__bubble--three" cx="850" cy="590" r="7" opacity=".4" />
        </g>
      </g>

      {/* Main gate and architecture */}
      <g className="splash-art__parallax-mid">
        {/* Monumental carved arch */}
        <g className="splash-art__arch">
          <path
            d="M285 760 L285 400 C285 280 510 205 720 205 C930 205 1155 280 1155 400 L1155 760"
            fill="none"
            stroke="#513727"
            strokeWidth="43"
            strokeLinecap="round"
            filter="url(#woodShadow)"
          />

          <path
            d="M285 760 L285 400 C285 280 510 205 720 205 C930 205 1155 280 1155 400 L1155 760"
            fill="none"
            stroke="url(#wood)"
            strokeWidth="33"
            strokeLinecap="round"
          />

          <path
            d="M285 760 L285 400 C285 280 510 205 720 205 C930 205 1155 280 1155 400 L1155 760"
            fill="none"
            stroke="url(#goldCarving)"
            strokeWidth="5"
            strokeLinecap="round"
          />

          <path
            d="M304 744 L304 407 C304 305 520 232 720 232 C920 232 1136 305 1136 407 L1136 744"
            fill="none"
            stroke="#F3CC98"
            strokeWidth="2"
            strokeDasharray="3 12"
            opacity=".75"
          />

          {/* Upper arch ornament */}
          <g className="splash-art__arch-ornament">
            <path
              d="M545 240 Q720 112 895 240"
              fill="none"
              stroke="#F5D3A0"
              strokeWidth="4"
            />

            <path
              d="M585 251 Q720 151 855 251"
              fill="none"
              stroke="#DDAA6D"
              strokeWidth="2"
            />

            <path
              d="M720 194 Q677 145 690 117 Q715 120 720 151 Q735 114 760 117 Q772 145 720 194Z"
              fill="url(#woodLight)"
              stroke="#F8DDB0"
              strokeWidth="3"
            />

            <path
              d="M720 185 Q691 159 701 142 Q717 150 720 167 Q729 146 742 142 Q751 159 720 185Z"
              fill="#8F5A36"
              stroke="#F3D0A0"
              strokeWidth="2"
            />

            <circle cx="720" cy="151" r="7" fill="#FCE4B7" />
          </g>
        </g>

        {/* Side carved gates */}
        <CarvedGate />
        <CarvedGate flip />

        {/* Main gate side ornaments */}
        <g
          fill="none"
          stroke="#F0C894"
          strokeWidth="4"
          strokeLinecap="round"
        >
          <path d="M300 470 Q330 425 354 447 Q378 468 340 495" />
          <path d="M1140 470 Q1110 425 1086 447 Q1062 468 1100 495" />

          <path d="M300 565 Q330 520 354 542 Q378 565 340 590" />
          <path d="M1140 565 Q1110 520 1086 542 Q1062 565 1100 590" />
        </g>
      </g>

      {/* Central statues */}
      <g className="splash-art__parallax-figures">
        {/* Pedestal shadow */}
        <ellipse
          cx="720"
          cy="765"
          rx="258"
          ry="26"
          fill="#032F3D"
          opacity=".3"
        />

        {/* Royal carved pedestal */}
        <g className="splash-art__pedestal">
          <path
            d="M555 691 Q720 667 885 691 L933 745 Q720 781 507 745Z"
            fill="#69432E"
            stroke="#F0C58C"
            strokeWidth="5"
          />

          <path
            d="M535 726 Q720 757 905 726 L950 768 Q720 805 490 768Z"
            fill="url(#wood)"
            stroke="#EAC18A"
            strokeWidth="4"
          />

          <path
            d="M490 768 Q720 805 950 768 L968 791 Q720 832 472 791Z"
            fill="#583B2C"
            stroke="#EBC48D"
            strokeWidth="4"
          />

          <path
            d="M533 738 Q720 766 907 738 M508 775 Q720 813 932 775"
            fill="none"
            stroke="#F4D4A5"
            strokeWidth="3"
          />

          <path
            d="M555 754 Q720 782 885 754"
            fill="none"
            stroke="#D8A56C"
            strokeWidth="2"
            strokeDasharray="4 8"
          />

          {/* Pedestal center flower */}
          <g transform="translate(720 783)">
            <path
              d="M0 -10 Q-20 -26 -18 -7 Q-17 8 0 11 Q17 8 18 -7 Q20 -26 0 -10Z"
              fill="#DFAF76"
              stroke="#FFE0B1"
              strokeWidth="2"
            />
            <circle cx="0" cy="-1" r="5" fill="#79502F" />
          </g>
        </g>

        <PrincessFigure
          x={610}
          y={715}
          scale={0.82}
          pose="archer"
        />

        <PrincessFigure
          x={720}
          y={708}
          scale={0.96}
          pose="warrior"
        />

        <PrincessFigure
          x={830}
          y={715}
          scale={0.82}
          pose="scholar"
        />
      </g>

      {/* Foreground sea floor */}
      <g className="splash-art__parallax-front">
        <path
          d="M0 823 Q170 773 340 819 T720 817 T1100 815 T1440 820 L1440 900 L0 900Z"
          fill="#075568"
          opacity=".8"
        />

        <path
          d="M0 855 Q180 813 360 848 T720 855 T1080 842 T1440 858"
          fill="none"
          stroke="#2AB4B2"
          strokeWidth="4"
          opacity=".4"
        />

        {/* Coral beds */}
        <g className="splash-art__coral">
          <path
            d="M0 900 Q34 830 24 758 M22 900 Q84 834 76 760 M40 850 Q-3 816 5 785 M42 829 Q91 792 111 753"
            fill="none"
            stroke="url(#coralGradient)"
            strokeWidth="22"
            strokeLinecap="round"
          />

          <path
            d="M1440 900 Q1406 830 1416 758 M1418 900 Q1356 834 1364 760 M1400 850 Q1445 816 1435 785 M1398 829 Q1349 792 1329 753"
            fill="none"
            stroke="url(#coralGradient)"
            strokeWidth="22"
            strokeLinecap="round"
          />
        </g>

        {/* Sea plants */}
        <ReefPlant x={160} y={900} scale={1.05} />
        <ReefPlant x={280} y={895} scale={0.8} color="#269F9A" />
        <ReefPlant x={1160} y={900} scale={1.1} />
        <ReefPlant x={1290} y={895} scale={0.85} color="#269F9A" />

        {/* Coral clusters */}
        <g className="splash-art__coral-small">
          <path
            d="M330 900 Q350 835 385 820 Q398 852 366 900"
            fill="#F17F7F"
          />

          <path
            d="M1080 900 Q1060 835 1025 820 Q1012 852 1044 900"
            fill="#F17F7F"
          />

          <path
            d="M90 900 Q108 859 132 873 Q138 892 121 900Z"
            fill="#FFBF8E"
          />

          <path
            d="M1350 900 Q1332 859 1308 873 Q1302 892 1319 900Z"
            fill="#FFBF8E"
          />
        </g>

        {/* Small decorative shells */}
        <g fill="#EBC998" opacity=".8">
          <path d="M410 867 Q432 839 454 867 Q432 887 410 867Z" />
          <path d="M986 865 Q1008 837 1030 865 Q1008 885 986 865Z" />
          <path d="M690 877 Q720 845 750 877 Q720 897 690 877Z" />
        </g>
      </g>

      {/* Foreground light shimmer */}
      <g className="splash-art__light-shimmer">
        <path
          d="M400 320 Q470 300 540 322 M900 340 Q970 318 1040 342"
          fill="none"
          stroke="#D4FFF8"
          strokeWidth="3"
          opacity=".18"
        />

        <path
          d="M350 610 Q440 590 520 614 M920 610 Q1000 590 1090 614"
          fill="none"
          stroke="#D4FFF8"
          strokeWidth="2"
          opacity=".16"
        />
      </g>
    </svg>
  );
}