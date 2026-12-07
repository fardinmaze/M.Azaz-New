<script setup>
defineProps({ media: { type: Object, required: true } })
</script>

<template>
  <section id="media" class="media">
    <router-link class="cell-link" to="/media" aria-label="Media presence: talks and press"></router-link>
    <!-- round disc from the design with the media video always playing inside it -->
    <span class="media__disc" aria-hidden="true">
      <video src="/assets/media.mp4" autoplay muted loop playsinline preload="auto"></video>
    </span>
    <span class="media__rings" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="spark spark--2" aria-hidden="true"></span>
    <span class="spark spark--4" aria-hidden="true"></span>
    <div class="media__text">
      <h2 class="media__title">{{ media.title }}</h2>
      <p class="media__blurb">{{ media.blurb }}</p>
    </div>
    <img class="media__mic" src="/assets/mic-real.webp" alt="" width="270" height="558" aria-hidden="true" />
  </section>
</template>
