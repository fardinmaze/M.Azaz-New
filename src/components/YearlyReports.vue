<script setup>
// Yearly Reports: title top-left, three report covers fanned out along the bottom edge.
defineProps({ report: { type: Object, required: true } })
</script>

<template>
  <section id="reports" class="yearly">
    <h2 class="yearly__title"><router-link to="/research"><span>Yearly</span><span>Reports</span></router-link></h2>
    <a v-for="(r, n) in report.covers" :key="r.src" class="ycover" :class="`ycover--${n + 1}`" :href="r.url" target="_blank" rel="noopener noreferrer" :aria-label="r.title">
      <img :src="r.src" :alt="r.title" loading="lazy" />
    </a>
  </section>
</template>
