export function Lake() {
  return (
    <svg
      viewBox="0 0 660 190"
      preserveAspectRatio="xMidYMid slice"
      aria-label="Illustration of Lake Como at sunset"
      role="img"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#ffdab4" />
          <stop offset="1" stopColor="#fff2d0" />
        </linearGradient>
        <linearGradient id="water" x2="0" y2="1">
          <stop stopColor="#a8dad1" />
          <stop offset="1" stopColor="#479b9d" />
        </linearGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0h660v190H0z" />
      <circle fill="#fff8d9" cx="403" cy="61" r="34" />
      <path
        fill="#c5c7b5"
        d="M0 58L113 22l68 41 30-8 42 20 57-25 104 48 100-61 54 16 92-39v105H0"
      />
      <path
        fill="#85afab"
        d="M0 36l100 5 82 39 55 4 84 24 39-11 80-10 88-37 45 5 87-37v110H0"
      />
      <path
        fill="#417d7c"
        d="M0 0l69 20 49 38 40 9 55 32 71 14H0M660 0l-71 31-40 39-32 6-43 24-58 13h244"
      />
      <path fill="url(#water)" d="M0 111h660v79H0z" />
      <path
        fill="#ffe7b1"
        opacity=".82"
        d="M376 112h50l-23 4 41 3-71 3 43 2-27 4 32 1-55 4 46 3-33 3 55 3-70 2 34-6-50-5 41-6-34-6 45-5"
      />
      <path
        fill="#225a58"
        d="M0 28l76 38 40 35 87 20L0 145M660 50l-72 41-83 34 155 7"
      />
      {Array.from({ length: 20 }, (_, i) => (
        <path
          key={i}
          stroke="#fff5d7"
          opacity=".48"
          d={
            "M" +
            ((i * 107) % 660) +
            " " +
            (125 + ((i * 31) % 64)) +
            "h" +
            (14 + (i % 5) * 12)
          }
        />
      ))}
      <path
        d="M0 103L130 126 218 157 282 190H0M660 120l-76 15-56 36-58 19h190"
        fill="#143f3c"
      />
      {[56, 80, 92, 139, 153, 571, 596, 610, 636].map((x, i) => (
        <path
          key={x}
          transform={"translate(" + x + " " + (i % 3) * 16 + ")"}
          d="M-8 129Q-7 65 0 40Q7 65 8 129"
          fill="#103a36"
        />
      ))}
      <g transform="translate(95 102)">
        <path fill="#ffe1a2" d="M0 0h39v33H0z" />
        <path fill="#df8459" d="M-4 0L8-10h23L43 0" />
        <path
          stroke="#385758"
          strokeWidth="4"
          strokeDasharray="6 6"
          d="M8 6v24M19 6v24M30 6v24"
        />
      </g>
      <path fill="#fff7df" d="M319 144h-28l28-41zm3 0v-33l13 33z" />
      <path fill="#154843" d="M289 147h49l-9 6h-33z" />
    </svg>
  );
}
