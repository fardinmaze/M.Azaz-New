<script setup>
// Rivers & Ecology: an animated river scene (waves, boat, birds, reeds, sun) behind the label,
// plus a rotating "rivers · wetlands · deltas" badge in the style of the reference site.
defineProps({ label: { type: String, required: true }, sub: { type: String, default: '' } })
</script>

<template>
  <a id="rivers" href="#rivers" class="cell cell--rivers g-rivers rv">
    <svg class="rv__scene" viewBox="0 0 480 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g class="rv__sun">
        <circle cx="62" cy="58" r="30" fill="#ffda47" opacity=".28" class="rv__halo" />
        <circle cx="62" cy="58" r="20" fill="#ffda47" />
      </g>
      <g class="rv__birds" fill="none" stroke="#005c84" stroke-width="1.6" stroke-linecap="round">
        <path class="rv__bird rv__bird--1" d="M0 0 q5 -7 10 0 q5 -7 10 0" />
        <path class="rv__bird rv__bird--2" d="M0 0 q4 -6 8 0 q4 -6 8 0" />
        <path class="rv__bird rv__bird--3" d="M0 0 q3 -5 6 0 q3 -5 6 0" />
      </g>
      <g class="rv__reeds" stroke="#4d6a55" stroke-width="2" fill="none" stroke-linecap="round">
        <path class="rv__reed" d="M436 262 Q438 222 446 190" />
        <path class="rv__reed rv__reed--b" d="M448 262 Q452 218 466 196" />
        <path class="rv__reed" d="M458 262 Q458 226 462 204" />
        <path class="rv__reed rv__reed--b" d="M424 262 Q424 232 430 212" />
      </g>
      <path class="rv__wave rv__wave--a" fill="#bfe3f5" opacity=".75" d="M0 170 q40 -14 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V262 H0z" />
      <g class="rv__boat-pos">
        <g class="rv__boat">
          <path d="M-24 0 h48 l-9 11 h-30z" fill="#005c84" />
          <path d="M0 -2 V-34 L18 -6z" fill="#ea3357" />
          <path d="M-2 -2 V-26 L-16 -6z" fill="#fff" opacity=".9" />
        </g>
      </g>
      <path class="rv__wave rv__wave--b" fill="#75c0eb" opacity=".8" d="M0 192 q30 -12 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V262 H0z" />
      <path class="rv__wave rv__wave--c" fill="#007fb2" opacity=".85" d="M0 214 q50 -14 100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 t100 0 V262 H0z" />
    </svg>

    <svg class="rv__badge" viewBox="0 0 100 100" aria-hidden="true">
      <defs><path id="rv-circle" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" /></defs>
      <g class="rv__badge-ring">
        <text font-size="10.5" letter-spacing="2.6" fill="#005c84" font-weight="600">
          <textPath href="#rv-circle">RIVERS · WETLANDS · DELTAS · CITIES ·</textPath>
        </text>
      </g>
      <path d="M50 38 C 44 47, 41 52, 41 57 a9 9 0 0 0 18 0 C59 52 56 47 50 38z" fill="#ea3357" class="rv__drop" />
    </svg>

    <span class="rv__text">
      <span class="cell__label">{{ label }}</span>
      <span v-if="sub" class="cell__sub">{{ sub }}</span>
    </span>
  </a>
</template>
