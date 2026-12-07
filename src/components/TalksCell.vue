<script setup>
defineProps({ title: { type: String, required: true } })
</script>

<template>
  <section id="videos" class="talks">
    <h2 class="talks__head"><router-link to="/media">{{ title }}</router-link></h2>
    <div class="talks__video">
      <video src="/assets/talks.mp4" autoplay muted loop playsinline preload="metadata" aria-label="Talks in press media"></video>
      <router-link class="cell-link" to="/media" :aria-label="title"></router-link>
    </div>
  </section>
</template>
