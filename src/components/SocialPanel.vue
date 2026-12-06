<script setup>
// Accordion content: logos on top, one cell's height of reels below.
// Each reel shows its own thumbnail (the player, scaled to fit) with an Instagram logo badge
// where the play button would be. The whole card is a link that opens the reel in a new tab.
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { socialLinks, instagramReels, facebookReels } from '../data.js'

const reels = computed(() => {
  const ig = instagramReels.length > 0
  return (ig ? instagramReels : facebookReels).map((url) => ({
    url,
    w: ig ? 326 : 300,
    h: ig ? 600 : 534,
    src: ig
      ? `${url.replace(/\/?$/, '/')}embed/`
      : `https://www.facebook.com/plugins/video.php?height=534&width=300&show_text=false&href=${encodeURIComponent(url)}`,
  }))
})

const strip = ref(null)
const height = ref(260)
let ro = null
onMounted(() => {
  ro = new ResizeObserver(([e]) => { height.value = e.contentRect.height })
  ro.observe(strip.value)
})
onUnmounted(() => ro && ro.disconnect())
const scale = (r) => Math.max(0.2, (height.value - 16) / r.h)
</script>

<template>
  <div class="social">
    <ul class="social__logos">
      <li v-for="s in socialLinks" :key="s.id">
        <a :href="s.profile || '#'" :aria-label="s.label" :target="s.profile ? '_blank' : null" rel="noopener noreferrer" @click="!s.profile && $event.preventDefault()">
          <img :src="s.icon" alt="" />
        </a>
      </li>
    </ul>
    <div ref="strip" class="social__reels">
      <div class="reels">
        <div v-for="(r, i) in reels" :key="r.url" class="reel" :style="{ width: r.w * scale(r) + 'px', height: r.h * scale(r) + 'px' }">
          <iframe
            :src="r.src"
            :width="r.w"
            :height="r.h"
            :style="{ transform: `scale(${scale(r)})` }"
            title=""
            tabindex="-1"
            loading="lazy"
            aria-hidden="true"
            referrerpolicy="origin-when-cross-origin"
          ></iframe>
          <a class="reel__link" :href="r.url" target="_blank" rel="noopener noreferrer" :aria-label="`Watch reel ${i + 1}`">
            <span class="reel__badge"><img src="/assets/instagram.svg" alt="" /></span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>
