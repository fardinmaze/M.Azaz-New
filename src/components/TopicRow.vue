<script setup>
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <div class="topic-row">
    <a v-for="i in items" :key="i" href="#" class="topic-row__item">{{ i }}</a>
  </div>
</template>
