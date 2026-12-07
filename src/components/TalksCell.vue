<script setup>
defineProps({ title: { type: String, required: true } })
</script>

<template>
  <section id="videos" class="talks">
    <h2 class="talks__head">{{ title }}</h2>
    <div class="talks__video">
      <video src="/assets/talks.mp4" autoplay muted loop playsinline preload="metadata" aria-label="Talks in press media"></video>
    </div>
  </section>
</template>
