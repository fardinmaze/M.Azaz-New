<script setup>
// The microphone is the exported illustration, sliced into its parts so they can move on their own:
// the six sound-wave bars act as an equalizer and the mic itself sways as if it were talking.
defineProps({ media: { type: Object, required: true } })

const SRC = 400 // px width of the exported image
// [x, width, centre-y] in image pixels (measured from the artwork)
const bars = [
  [0, 16, 114.5], [31, 16, 118.5], [62, 16, 125.5],
  [322, 16, 125.5], [353, 16, 118.5], [384, 16, 114.5],
]
const BODY = [92, 216]

const style = ([x, w, cy], i) => ({
  left: (x / SRC) * 100 + '%',
  width: (w / SRC) * 100 + '%',
  backgroundSize: (SRC / w) * 100 + '% 100%',
  backgroundPosition: (x / (SRC - w)) * 100 + '% 0',
  '--cy': ((cy ?? 50) / SRC) * 100 + '%',
  '--d': [0.9, 0.7, 1.05, 0.8, 0.65, 1][i] + 's',
  '--delay': -[0, 0.35, 0.15, 0.5, 0.25, 0.6][i] + 's',
})
const bodyStyle = style([BODY[0], BODY[1]], 0)
</script>

<template>
  <section id="media" class="media">
    <!-- sound rings pulsing out of the microphone, and a few twinkles -->
    <span class="media__disc" aria-hidden="true">
      <video src="/assets/media.mp4" autoplay muted loop playsinline preload="auto"></video>
    </span>
    <span class="media__rings" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="spark spark--2" aria-hidden="true"></span>
    <span class="spark spark--4" aria-hidden="true"></span>
    <div class="media__text">
      <h2 class="media__title">{{ media.title }}</h2>
      <p class="media__blurb">{{ media.blurb }}</p>
    </div>
    <div class="media__art mic" aria-hidden="true">
      <span v-for="(b, i) in bars" :key="i" class="mic__s mic__bar" :style="style(b, i)"></span>
      <span class="mic__s mic__body" :style="bodyStyle"></span>
    </div>
  </section>
</template>
