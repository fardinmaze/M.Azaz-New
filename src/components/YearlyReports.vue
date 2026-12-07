<script setup>
import { ref } from 'vue'
// Yearly Reports: the sketch video rests on its first frame (42% opacity). Hovering plays it; after the cursor
// leaves, the current play runs to the end and it returns to the first frame, paused.
defineProps({ report: { type: Object, required: true } })

const video = ref(null)
let hovering = false
const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

const enter = () => {
  hovering = true
  if (!reduce) video.value?.play().catch(() => {})
}
const leave = () => { hovering = false } // finishes the current play, then rests
const ended = () => {
  const v = video.value
  v.currentTime = 0
  if (hovering && !reduce) v.play().catch(() => {})
}
</script>

<template>
  <section id="reports" class="yearly" @pointerenter="enter" @pointerleave="leave">
    <video ref="video" class="yearly__video" src="/assets/yearly-bg.mp4#t=0.001" muted playsinline preload="auto" aria-hidden="true" @ended="ended"></video>
    <div class="yearly__body">
      <h2 class="yearly__title">{{ report.title }}</h2>
      <ul class="yearly__items">
        <li v-for="i in report.items" :key="i"><a href="#reports">{{ i }}</a></li>
      </ul>
    </div>
  </section>
</template>
