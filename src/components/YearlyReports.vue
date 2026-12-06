<script setup>
defineProps({ report: { type: Object, required: true } })
</script>

<template>
  <section id="reports" class="yearly">
    <a class="yearly__card" href="#reports">
      <h2 class="yearly__title">{{ report.title }}</h2>
      <ul class="yearly__items">
        <li v-for="i in report.items" :key="i">{{ i }}</li>
      </ul>
    </a>
  </section>
</template>
