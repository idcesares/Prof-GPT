<svg class="flight" viewBox="0 0 480 184" fill="none" aria-hidden="true">
  <defs>
    <pattern
      id="hatch"
      width="3.5"
      height="3.5"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(34)"
    >
      <path d="M0 0V4" stroke="#783123" stroke-width="1.15" />
    </pattern>
    <pattern id="dots" width="5" height="5" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="0.85" fill="currentColor" />
    </pattern>
    <path id="star" d="M0 -12Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0Q-1 -1 0 -12Z" />
  </defs>
  <circle cx="332" cy="92" r="76" fill="#efbd71" opacity=".33" />
  <circle cx="367" cy="109" r="60" fill="url(#dots)" opacity=".55" />
  {#each Array(10) as _, i}
    <path
      d={`M175 ${150 + i * 2}C248 ${104 + i * 5} 303 ${210 - i * 4} 455 ${86 + i * 6}`}
      stroke="currentColor"
      opacity=".4"
      stroke-width="1"
    />
  {/each}
  <path
    class="trail"
    d="M9 112C93 177 170 52 106 59C48 66 125 186 253 96"
    stroke="currentColor"
    stroke-dasharray="5 7"
    stroke-width="2"
    stroke-linecap="round"
  />
  <use href="#star" fill="#bd542d" x="165" y="48" />
  <use href="#star" fill="currentColor" x="420" y="68" />
  <use
    href="#star"
    fill="#d09134"
    x="47"
    y="87"
    transform="translate(15 26) scale(.7)"
  />
  <circle cx="197" cy="115" r="4" fill="#d09134" />
  <circle cx="132" cy="144" r="2.8" fill="currentColor" />
  <g class="plane">
    <path fill="#c55830" d="M202 63 389 19 276 90Z" />
    <path fill="url(#hatch)" d="M202 63 389 19 276 90Z" />
    <path fill="#104945" d="M276 90 389 19 277 137Z" />
    <path fill="#137970" d="M277 137 293 97 389 19Z" />
    <path fill="#e07b48" d="M293 97 389 19 349 133Z" />
    <path fill="#fff0d4" d="M276 90 389 19 278 93ZM293 97 389 19 296 99Z" />
    <path
      stroke="#813626"
      stroke-linecap="round"
      opacity=".5"
      d="m310 90 51 -43m-46 46 31 -27"
    />
  </g>
</svg>

<style>
  .flight {
    width: 40%;
    color: var(--teal);
    overflow: visible;
  }
  .plane {
    animation: float 6s ease-in-out infinite;
    transform-origin: 65% 45%;
  }
  .trail {
    animation: dash 40s linear infinite;
  }
  @keyframes dash {
    to {
      stroke-dashoffset: -240;
    }
  }
  @keyframes float {
    50% {
      transform: translate(3px, -5px) rotate(-2deg);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .trail,
    .plane {
      animation: none;
    }
  }
  @media (max-width: 760px) {
    .flight {
      width: 155px;
      position: absolute;
      right: -5px;
      top: 14px;
    }
  }
  @media (max-width: 500px) {
    .flight {
      width: 112px;
      top: 24px;
      right: -6px;
    }
  }
  @media (max-width: 365px) {
    .flight {
      display: none;
    }
  }
</style>
