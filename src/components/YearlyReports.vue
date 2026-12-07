<script setup>
// Yearly Reports: title top-left, three report covers fanned out along the bottom edge.
defineProps({ report: { type: Object, required: true } })
</script>

<template>
  <section id="reports" class="yearly">
    <h2 class="yearly__title"><span>Yearly</span><span>Reports</span></h2>
    <a v-for="(r, n) in report.covers" :key="r.src" class="ycover" :class="`ycover--${n + 1}`" href="#reports" :aria-label="r.title">
      <img :src="r.src" :alt="r.title" loading="lazy" />
    </a>
  </section>
</template>
