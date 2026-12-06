<script setup>
import { ref } from 'vue'

defineProps({ text: { type: String, required: true } })

const sil = ref(null)
let stopTimer = null

// The silhouette clip (part 3) restarts each time the panel is entered and rises from the bottom.
function enter() {
  clearTimeout(stopTimer)
  const v = sil.value
  if (!v) return
  v.currentTime = 0
  v.playbackRate = 0.7 // a little slower
  v.play().catch(() => {})
}
function leave() {
  clearTimeout(stopTimer)
  stopTimer = setTimeout(() => sil.value && sil.value.pause(), 3000)
}
</script>

<template>
  <div class="tagline" tabindex="0" @pointerenter="enter" @pointerleave="leave" @focusin="enter" @focusout="leave">
    <video
      ref="sil"
      class="tagline__sil"
      src="/assets/part-3-silhouette.mp4"
      muted
      playsinline
      preload="auto"
      aria-hidden="true"
    ></video>
    <!-- text never moves; the button appears just below it -->
    <div class="tagline__copy">
      <p class="tagline__text">{{ text }}</p>
      <a class="tagline__cta" href="#about">More About M Azaz</a>
    </div>
  </div>
</template>
