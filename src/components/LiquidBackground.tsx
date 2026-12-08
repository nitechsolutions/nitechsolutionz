
export default function LiquidBackground() {
  return (
    <div className="liquid-background" aria-hidden="true">
      <div className="liquid-glow" />

      <svg
        className="liquid-waves"
        viewBox="0 0 1440 650"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="glassWave1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".95" />
            <stop offset="45%" stopColor="#b7d9ff" stopOpacity=".8" />
            <stop offset="100%" stopColor="#579cf0" stopOpacity=".3" />
          </linearGradient>

          <linearGradient id="glassWave2" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".3" />
            <stop offset="50%" stopColor="#6eafff" stopOpacity=".55" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity=".8" />
          </linearGradient>

          <linearGradient id="glassWave3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".8" />
            <stop offset="100%" stopColor="#79b9ff" stopOpacity=".08" />
          </linearGradient>

          <filter id="softBlur">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>

        {/* Soft blue atmospheric glow */}
        <ellipse
          cx="950"
          cy="100"
          rx="550"
          ry="230"
          fill="#6baaff"
          opacity=".22"
          filter="url(#softBlur)"
        />

        {/* Main glass wave */}
        <path
          d="M-100 20 C180 -160 390 -80 610 20
             C850 130 1050 160 1500 -100
             L1500 200 C1120 370 870 280 650 150
             C390 0 180 0 -100 230Z"
          fill="url(#glassWave1)"
        />

        {/* Inner wave */}
        <path
          d="M-100 100 C170 -40 390 20 590 120
             C830 240 1050 300 1500 20
             L1500 160 C1100 430 850 340 610 210
             C370 80 150 100 -100 300Z"
          fill="url(#glassWave2)"
          opacity=".7"
        />

        {/* Large lower curved surface */}
        <path
          d="M-100 170 C200 20 420 150 620 260
             C850 400 1100 410 1500 180
             L1500 360 C1100 550 830 490 590 350
             C350 210 120 180 -100 400Z"
          fill="url(#glassWave3)"
          opacity=".6"
        />

        {/* Glass reflection edges */}
        <g fill="none" stroke="#ffffff" strokeWidth="2">
          <path
            d="M-100 20 C180 -160 390 -80 610 20
               C850 130 1050 160 1500 -100"
            opacity=".85"
          />
          <path
            d="M-100 100 C170 -40 390 20 590 120
               C830 240 1050 300 1500 20"
            opacity=".65"
          />
          <path
            d="M-100 170 C200 20 420 150 620 260
               C850 400 1100 410 1500 180"
            opacity=".4"
          />
        </g>
      </svg>
    </div>
  );
}
