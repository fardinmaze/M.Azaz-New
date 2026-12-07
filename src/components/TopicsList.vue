<script setup>
defineProps({ items: { type: Array, required: true }, routes: { type: Array, default: () => [] } })
</script>

<template>
  <ul class="tlist">
    <li v-for="(i, n) in items" :key="i">
      <router-link :to="routes[n] || '/research'" class="tlist__row">
        <span>{{ i }}</span>
        <img src="/assets/arrow-up-right.svg" alt="" width="24" height="24" />
      </router-link>
    </li>
  </ul>
</template>
