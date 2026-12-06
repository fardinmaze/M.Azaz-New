<script setup>
// Explaining Videos: pulsing play button, floating video cards, equalizer and a rotating sticker
// (the "Learn with me on Patreon" starburst idea from the reference site).
import { computed } from 'vue'
import { videos } from '../content.js'

defineProps({ label: { type: String, required: true }, sub: { type: String, default: '' } })

const count = videos.length
// 16-point starburst
const burst = computed(() => {
  const pts = []
  for (let i = 0; i < 32; i++) {
    const r = i % 2 ? 36 : 48
    const a = (Math.PI * 2 * i) / 32
    pts.push(`${(50 + r * Math.sin(a)).toFixed(1)},${(50 - r * Math.cos(a)).toFixed(1)}`)
  }
  return pts.join(' ')
})
</script>

<template>
  <a id="videos" href="#videos" class="cell cell--videos g-videos vd">
    <svg class="vd__scene" viewBox="0 0 480 260" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <!-- play button with ripples -->
      <g transform="translate(78 192)">
        <circle class="vd__ripple" r="26" fill="none" stroke="#ea3357" stroke-width="2" />
        <circle class="vd__ripple vd__ripple--2" r="26" fill="none" stroke="#ea3357" stroke-width="2" />
        <circle class="vd__ripple vd__ripple--3" r="26" fill="none" stroke="#ea3357" stroke-width="2" />
        <circle class="vd__play" r="26" fill="#ea3357" />
        <path d="M-7 -11 L13 0 L-7 11z" fill="#fff" />
      </g>

      <!-- floating video cards -->
      <g class="vd__card vd__card--1">
        <rect x="372" y="168" width="70" height="46" rx="6" fill="#2254d2" />
        <path d="M399 181 L415 191 L399 201z" fill="#fff" />
        <rect x="378" y="206" width="30" height="3" rx="1.5" fill="#fff" opacity=".6" />
      </g>
      <g class="vd__card vd__card--2">
        <rect x="414" y="134" width="52" height="34" rx="5" fill="#ffda47" />
        <path d="M434 143 L446 151 L434 159z" fill="#413608" />
      </g>
      <g class="vd__card vd__card--3">
        <rect x="316" y="196" width="44" height="30" rx="5" fill="#59c391" />
        <path d="M331 204 L342 211 L331 218z" fill="#094f2e" />
      </g>

      <!-- equalizer -->
      <g class="vd__eq" fill="#005c84">
        <rect x="200" y="226" width="6" height="22" rx="3" />
        <rect x="212" y="226" width="6" height="22" rx="3" />
        <rect x="224" y="226" width="6" height="22" rx="3" />
        <rect x="236" y="226" width="6" height="22" rx="3" />
        <rect x="248" y="226" width="6" height="22" rx="3" />
        <rect x="260" y="226" width="6" height="22" rx="3" />
      </g>
    </svg>

    <!-- rotating sticker -->
    <span class="vd__sticker" aria-hidden="true">
      <svg viewBox="0 0 100 100" class="vd__burst"><polygon :points="burst" fill="#fff" stroke="#ea3357" stroke-width="1.4" stroke-linejoin="round" /></svg>
      <span class="vd__sticker-text"><b>{{ count }}</b><i>explainers</i></span>
    </span>

    <span class="vd__text">
      <span class="cell__label">{{ label }}</span>
      <span v-if="sub" class="cell__sub">{{ sub }}</span>
    </span>
  </a>
</template>
