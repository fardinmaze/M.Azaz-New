<script setup>
import { useRoute } from 'vue-router'
import SiteHeader from './inner/components/SiteHeader.vue'
import SiteFooter from './inner/components/SiteFooter.vue'

const route = useRoute()
</script>

<template>
  <router-view v-if="route.path === '/'" />
  <!-- inner pages (About, Research, Books, Media) keep the previous website's header, footer and styling -->
  <div v-else class="pg-root">
    <SiteHeader />
    <main class="pg-main"><router-view /></main>
    <SiteFooter />
  </div>
</template>
