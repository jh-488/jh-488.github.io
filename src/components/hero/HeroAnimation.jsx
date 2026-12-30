const HeroAnimation = () => {
  return (
    <svg
      viewBox="0 0 600 600"
      role="img"
      aria-label="Code written in a student's browser travels to a lab station, where an LED on an Arduino board blinks"
    >
      <g className="hero__labels" fill="#ffffff">
        <text x="24" y="32">A student&apos;s browser</text>
        <text x="24" y="358">A real board in the lab</text>
      </g>

      {/* Browser window with the code */}
      <rect x="24" y="50" width="452" height="212" rx="10" fill="#ffffff" />
      <path d="M24 60a10 10 0 0 1 10-10h432a10 10 0 0 1 10 10v24H24z" fill="#cfe0df" />
      <g fill="#7d9b99">
        <circle cx="44" cy="67" r="5" />
        <circle cx="62" cy="67" r="5" />
        <circle cx="80" cy="67" r="5" />
      </g>
      <g className="hero__code" fontSize="18" fill="#12201f">
        <text x="48" y="118">{"void loop() {"}</text>
        <text x="70" y="146">digitalWrite(13, HIGH);</text>
        <text x="70" y="174">delay(600);</text>
        <text x="70" y="202">digitalWrite(13, LOW);</text>
        <text x="70" y="230">delay(600);</text>
      </g>

      {/* Connection and the packet travelling along it */}
      <path
        d="M476 156h56v216"
        stroke="#9fd0d0"
        strokeWidth="3"
        strokeDasharray="3 10"
        strokeLinecap="round"
        fill="none"
      />
      <rect className="hero__packet" x="519" y="330" width="26" height="26" rx="5" fill="#ffb02e" />

      {/* Arduino board */}
      <path d="M52 392h470l34 26v138a12 12 0 0 1-12 12H52a12 12 0 0 1-12-12V404a12 12 0 0 1 12-12z" fill="#003a3e" />
      <path d="M48 382h470l34 26v138a12 12 0 0 1-12 12H48a12 12 0 0 1-12-12V394a12 12 0 0 1 12-12z" fill="#0c9aa0" />
      <rect x="14" y="404" width="86" height="58" rx="3" fill="#c9d3d3" />
      <rect x="14" y="448" width="86" height="14" fill="#9caaa9" />
      <rect x="22" y="492" width="70" height="44" rx="3" fill="#16211f" />
      <rect x="150" y="392" width="350" height="20" rx="2" fill="#16211f" />
      <rect x="210" y="528" width="290" height="20" rx="2" fill="#16211f" />
      <path d="M160 402h332M220 538h272" stroke="#6f8583" strokeWidth="6" strokeDasharray="6 14" />
      <path d="M272 460h212M272 510h212" stroke="#c9d3d3" strokeWidth="6" strokeDasharray="6 11" />
      <rect x="262" y="463" width="230" height="44" rx="3" fill="#16211f" />
      <circle cx="278" cy="485" r="5" fill="#33423f" />
      <rect x="124" y="484" width="44" height="26" rx="13" fill="#c9d3d3" />

      {/* LED */}
      <g className="hero__led" fill="#ffb02e">
        <circle cx="196" cy="440" r="34" opacity=".28" />
        <circle cx="196" cy="440" r="20" opacity=".5" />
      </g>
      <rect x="185" y="433" width="22" height="14" rx="2" fill="#fff3d6" />
      <rect className="hero__led" x="185" y="433" width="22" height="14" rx="2" fill="#ffb02e" />
      <text className="hero__code" x="222" y="446" fontSize="15" fill="#ffffff">pin 13</text>
    </svg>
  )
}

export default HeroAnimation
