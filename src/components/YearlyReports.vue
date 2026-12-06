<script setup>
// Yearly Reports card: confetti drifting in the background (like the reference site's "Weekly Horoscopes")
// and a small animated icon for each report.
defineProps({ report: { type: Object, required: true } })

const icons = ['wave', 'drop', 'tree']
const confetti = [
  { x: 8, y: 14, c: '#ea3357', s: 'tri', d: 0 }, { x: 22, y: 78, c: '#ffda47', s: 'dot', d: 1.2 },
  { x: 34, y: 10, c: '#2254d2', s: 'bar', d: 2.1 }, { x: 47, y: 86, c: '#ea3357', s: 'dot', d: .6 },
  { x: 60, y: 12, c: '#ffda47', s: 'tri', d: 1.7 }, { x: 74, y: 80, c: '#2254d2', s: 'tri', d: .3 },
  { x: 88, y: 18, c: '#ea3357', s: 'bar', d: 2.6 }, { x: 93, y: 70, c: '#ffda47', s: 'dot', d: 1.1 },
  { x: 14, y: 46, c: '#2254d2', s: 'dot', d: 2.3 }, { x: 82, y: 46, c: '#ea3357', s: 'tri', d: 1.5 },
]
</script>

<template>
  <section id="reports" class="yearly">
    <a class="yearly__card" href="#reports">
      <span v-for="(f, i) in confetti" :key="i" class="confetti" :class="`confetti--${f.s}`" :style="{ left: f.x + '%', top: f.y + '%', '--c': f.c, animationDelay: f.d + 's' }" aria-hidden="true"></span>
      <h2 class="yearly__title">{{ report.title }}</h2>
      <ul class="yearly__items">
        <li v-for="(i, n) in report.items" :key="i">
          <svg class="yicon" :class="`yicon--${icons[n]}`" viewBox="0 0 24 24" aria-hidden="true">
            <template v-if="icons[n] === 'wave'">
              <path class="y-w1" d="M2 10 q3 -4 5 0 t5 0 t5 0 t5 0" fill="none" stroke="#007fb2" stroke-width="2" stroke-linecap="round" />
              <path class="y-w2" d="M2 16 q3 -4 5 0 t5 0 t5 0 t5 0" fill="none" stroke="#75c0eb" stroke-width="2" stroke-linecap="round" />
            </template>
            <template v-else-if="icons[n] === 'drop'">
              <path class="y-drop" d="M12 3 C 8 9, 6 12, 6 15 a6 6 0 0 0 12 0 C18 12 16 9 12 3z" fill="#2254d2" />
              <path d="M9.5 15 a2.5 2.5 0 0 0 2.5 2.5" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" />
            </template>
            <template v-else>
              <g class="y-tree">
                <rect x="11" y="14" width="2" height="7" fill="#7a4a1d" />
                <circle cx="12" cy="9" r="6" fill="#2c8c5f" />
                <circle cx="9" cy="11" r="3.5" fill="#59c391" />
              </g>
            </template>
          </svg>
          {{ i }}
        </li>
      </ul>
    </a>
  </section>
</template>
