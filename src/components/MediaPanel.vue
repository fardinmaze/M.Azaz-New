<script setup>
defineProps({ media: { type: Object, required: true } })
</script>

<template>
  <section id="media" class="media">
    <div class="media__text">
      <h2 class="media__title">{{ media.title }}</h2>
      <p class="media__blurb">{{ media.blurb }}</p>
    </div>
    <img class="media__art" src="/assets/mic.webp" alt="" loading="lazy" />
  </section>
</template>
