<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import SocialPanel from './SocialPanel.vue'

const open = ref(false)
const mounted = ref(false) // build the reel frames only after the first open
const toggle = () => { open.value = !open.value; if (open.value) mounted.value = true }
const onKey = (e) => { if (e.key === 'Escape') open.value = false }
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <section class="cover">
    <div class="cover__img">
      <img src="/assets/hero.webp" alt="Portrait of Mohammad Azaz" width="1200" height="1450" fetchpriority="high" />
      <div class="cover__shade"></div>
    </div>
    <div class="cover__body">
      <div class="cover__top">
        <h1 class="cover__name">Mohammad<br />Azaz</h1>
        <p class="cover__role">Researcher · Urban policy advocate · Environmental organizer</p>
      </div>
      <button class="cover__social" :class="{ 'is-open': open }" :aria-expanded="open" aria-controls="social-panel" @click="toggle">
        <span>SOCIAL MEDIA</span>
        <img src="/assets/chevron-up.svg" alt="" width="20" height="20" />
      </button>
    </div>
    <!-- accordion: grows upward from the SOCIAL MEDIA bar -->
    <div id="social-panel" class="cover__accordion" :class="{ 'is-open': open }" :inert="!open">
      <SocialPanel v-if="mounted" />
    </div>
  </section>
</template>
