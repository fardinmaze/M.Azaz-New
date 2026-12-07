<script setup>
import { useHoverPlay } from '../hoverPlay.js'
// Rivers & Ecology: sketch video behind the title at 42% opacity. It rests on its first frame and plays
// while the cursor is over the cell, then finishes the current play and returns to the first frame.
defineProps({ title: { type: String, required: true } })
const { video, enter, leave, ended } = useHoverPlay()
</script>

<template>
  <section id="rivers" class="rivers" @pointerenter="enter" @pointerleave="leave">
    <router-link class="cell-link" to="/research" :aria-label="title"></router-link>
    <video ref="video" class="rivers__video" src="/assets/yearly-bg.mp4#t=0.001" muted playsinline preload="auto" aria-hidden="true" @ended="ended"></video>
    <h2 class="rivers__title">{{ title }}</h2>
  </section>
</template>
