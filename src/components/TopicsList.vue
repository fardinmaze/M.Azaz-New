<script setup>
defineProps({ items: { type: Array, required: true } })
</script>

<template>
  <ul class="tlist">
    <li v-for="i in items" :key="i">
      <a href="#" class="tlist__row">
        <span>{{ i }}</span>
        <img src="/assets/arrow-up-right.svg" alt="" width="24" height="24" />
      </a>
    </li>
  </ul>
</template>
