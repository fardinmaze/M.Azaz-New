<script setup>
import { useHoverPlay } from '../hoverPlay.js'
// Yearly Reports: sketch video at 42% opacity behind the text; rests on its first frame, plays on hover.
defineProps({ report: { type: Object, required: true } })
const { video, enter, leave, ended } = useHoverPlay()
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
