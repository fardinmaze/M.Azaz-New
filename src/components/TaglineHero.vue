<script setup>
defineProps({ text: { type: String, required: true }, cta: { type: String, default: 'More About M Azaz' } })
</script>

<template>
  <div class="tagline" tabindex="0">
    <!-- illustration sits in the lower part of the cell, below the text -->
    <img class="tagline__bg" src="/assets/tagline-bg.webp" alt="" width="1644" height="1044" aria-hidden="true" />
    <div class="tagline__copy">
      <p class="tagline__text">{{ text }}</p>
      <router-link class="tagline__cta" to="/about">{{ cta }}</router-link>
    </div>
  </div>
</template>
