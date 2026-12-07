<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { book, media, yearly, topicRoutes, footerLinks, menuLinks } from '../data.js'
import { lang, t, toggleLang } from '../i18n'
import HeroCover from '../components/HeroCover.vue'
import BooksPanel from '../components/BooksPanel.vue'
import MediaPanel from '../components/MediaPanel.vue'
import TaglineHero from '../components/TaglineHero.vue'
import RiversCell from '../components/RiversCell.vue'
import YearlyReports from '../components/YearlyReports.vue'
import TickerBar from '../components/TickerBar.vue'
import TopicsList from '../components/TopicsList.vue'
import TalksCell from '../components/TalksCell.vue'

const search = ref('')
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
            <span>{{ t('homeMenu') }}</span>
            <img src="/assets/menu.svg" alt="" width="20" height="20" />
          </button>
          <nav v-show="menuOpen" id="site-menu" class="menu__panel" aria-label="Sections">
            <router-link v-for="[k, to] in menuLinks" :key="k" :to="to" @click="menuOpen = false">{{ t(`nav.${k}`) }}</router-link>
          </nav>
        </div>
        <TaglineHero :text="t('coProduce')" :cta="t('moreAbout')" />
      </div>
      <RiversCell class="g-city" :title="lang === 'bn' ? t('riversTitle') : 'Rivers & Ecology'" />
      <YearlyReports class="g-yearly" :report="yearly" />

      <div class="g-c3top">
        <div class="topbar">
          <label class="search">
            <img src="/assets/search.svg" alt="" width="18" height="18" />
            <input v-model="search" type="search" :placeholder="t('search')" aria-label="Search" />
          </label>
          <div class="lang" role="group" aria-label="Language">
            <button :class="{ 'is-on': lang === 'en' }" @click="lang !== 'en' && toggleLang()">En</button>
            <span>/</span>
            <button :class="{ 'is-on': lang === 'bn' }" @click="lang !== 'bn' && toggleLang()">Bn</button>
          </div>
        </div>
        <BooksPanel :book="book" />
      </div>
      <TopicsList class="g-list" :items="t('topics')" :routes="topicRoutes" />
      <TalksCell class="g-talks" :title="t('talksHead')" />
    </div>

    <TickerBar />

    <footer class="footer">
      <nav class="footer__cell footer__links" aria-label="Footer">
        <template v-for="l in footerLinks" :key="l.label">
          <router-link v-if="l.to.startsWith('/')" :to="l.to">{{ l.label }}</router-link>
          <a v-else :href="l.to">{{ l.label }}</a>
        </template>
      </nav>
      <div class="footer__cell footer__mid">2025 © Mohammad Azaz. All rights reserved.</div>
      <div class="footer__cell footer__credit">
        <span>Site Credit - Design &amp; Developed by <span class="z">POWER N LLC</span></span>
      </div>
    </footer>
  </div>
</template>
