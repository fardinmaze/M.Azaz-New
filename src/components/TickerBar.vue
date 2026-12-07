<script setup>
// Scrolling ticker of recent talks, press and books (content from the existing site).
import { computed } from 'vue'
import { articles, videos, books } from '../content.js'

const items = computed(() => {
  const out = []
  articles.forEach((a) => out.push({ kind: 'In the press', text: a.title, from: a.outlet, href: a.url }))
  videos.forEach((v) => out.push({ kind: 'Watch', text: v.title, href: v.url }))
  books.forEach((b) => out.push({ kind: 'Book', text: b.title, href: '/books' }))
  return out
})
</script>

<template>
  <div class="ticker" aria-label="Recent press, talks and books">
    <div class="ticker__track">
      <template v-for="n in 2" :key="n">
        <template v-for="(it, i) in items" :key="`${n}-${i}`">
          <a
            v-if="it.href.startsWith('http')"
            class="ticker__item"
            :href="it.href"
            target="_blank"
            rel="noopener noreferrer"
            :aria-hidden="n === 2 ? 'true' : null"
            :tabindex="n === 2 ? -1 : null"
          >
            <svg class="ticker__star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6z" fill="currentColor" /></svg>
            <b>{{ it.kind }}:</b>&nbsp;<span class="ticker__text">{{ it.text }}</span><em v-if="it.from">&nbsp;· {{ it.from }}</em>
          </a>
          <router-link
            v-else
            class="ticker__item"
            :to="it.href"
            :aria-hidden="n === 2 ? 'true' : null"
            :tabindex="n === 2 ? -1 : null"
          >
            <svg class="ticker__star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1l2.6 7.4L22 11l-7.4 2.6L12 21l-2.6-7.4L2 11l7.4-2.6z" fill="currentColor" /></svg>
            <b>{{ it.kind }}:</b>&nbsp;<span class="ticker__text">{{ it.text }}</span>
          </router-link>
        </template>
      </template>
    </div>
  </div>
</template>
