<script setup>
defineProps({ items: { type: Array, required: true }, routes: { type: Array, default: () => [] } })
</script>

<template>
  <ul class="tlist">
    <li v-for="(i, n) in items" :key="i">
      <router-link :to="routes[n] || '/research'" class="tlist__row">
        <span>{{ i }}</span>
        <i class="tlist__arr" aria-hidden="true"></i>
      </router-link>
    </li>
  </ul>
</template>
