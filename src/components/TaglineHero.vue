<script setup>
defineProps({ text: { type: String, required: true } })
</script>

<template>
  <div class="tagline" tabindex="0">
    <!-- illustration sits in the lower part of the cell, below the text -->
    <img class="tagline__bg" src="/assets/tagline-bg.webp" alt="" width="1644" height="1044" aria-hidden="true" />
    <div class="tagline__copy">
      <p class="tagline__text">{{ text }}</p>
      <a class="tagline__cta" href="#about">More About M Azaz</a>
    </div>
  </div>
</template>
