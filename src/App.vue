<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { book, media, yearly, tagline, sections, subs, topicsTop, topicsBottom, footerLinks, menuLinks } from './data.js'
import HeroCover from './components/HeroCover.vue'
import BooksPanel from './components/BooksPanel.vue'
import MediaPanel from './components/MediaPanel.vue'
import TaglineHero from './components/TaglineHero.vue'
import YearlyReports from './components/YearlyReports.vue'
import TickerBar from './components/TickerBar.vue'
import TopicRow from './components/TopicRow.vue'

const search = ref('')
const lang = ref('en')
const menuOpen = ref(false)

const onKey = (e) => { if (e.key === 'Escape') menuOpen.value = false }
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="screen">
    <!-- One shared 3 x 3 grid (rows 311 / 260 / 261, columns 1fr) so every cell edge lines up as in the design -->
    <div class="screen__main">
      <HeroCover class="g-cover" />
      <MediaPanel class="g-media" :media="media" />

      <div class="g-stack">
        <div class="menu">
          <button class="bar--menu" :aria-expanded="menuOpen" aria-controls="site-menu" @click="menuOpen = !menuOpen">
            <span>Menu</span>
            <img src="/assets/menu.svg" alt="" width="20" height="20" />
          </button>
          <nav v-show="menuOpen" id="site-menu" class="menu__panel" aria-label="Sections">
            <a v-for="l in menuLinks" :key="l.href" :href="l.href" @click="menuOpen = false">{{ l.label }}</a>
          </nav>
        </div>
        <TaglineHero :text="tagline" />
      </div>
      <a id="rivers" href="#rivers" class="cell cell--rivers g-rivers"><span class="cell__label">{{ sections.rivers }}</span></a>
      <YearlyReports class="g-yearly" :report="yearly" />

      <div class="g-c3top">
        <div class="topbar">
          <label class="search">
            <img src="/assets/search.svg" alt="" width="18" height="18" />
            <input v-model="search" type="search" placeholder="Search here" aria-label="Search" />
          </label>
          <div class="lang" role="group" aria-label="Language">
            <button :class="{ 'is-on': lang === 'en' }" @click="lang = 'en'">En</button>
            <span>/</span>
            <button :class="{ 'is-on': lang === 'bn' }" @click="lang = 'bn'">Bn</button>
          </div>
        </div>
        <BooksPanel :book="book" />
      </div>
      <a id="videos" href="#videos" class="cell cell--videos g-videos"><span class="cell__label">{{ sections.videos }}</span></a>
      <div class="topics g-topics">
        <TopicRow :items="topicsTop" class="topics__top" />
        <div class="topics__video">
          <video class="topics__video-slot" src="/assets/talks.mp4" autoplay muted loop playsinline preload="metadata" aria-label="Talks in press media"></video>
        </div>
        <TopicRow :items="topicsBottom" />
      </div>
    </div>

    <TickerBar />

    <footer class="footer">
      <nav class="footer__cell footer__links" aria-label="Footer">
        <a v-for="l in footerLinks" :key="l" href="#">{{ l }}</a>
      </nav>
      <div class="footer__cell footer__mid">2025 © Mohammad Azaz. All rights reserved.</div>
      <div class="footer__cell footer__credit">
        <span>Site Credit - Design &amp; Developed by <span class="z">POWER N LLC</span></span>
      </div>
    </footer>
  </div>
</template>
