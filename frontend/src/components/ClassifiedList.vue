// Right side Box
<template>
  <li v-for="ad in ads" :key="ad.title">
    <a href="#"><b>{{ ad.title }}</b></a>
    <br><em>{{ ad.category }}</em>
  </li>
</template>

<script setup>
import { ref } from 'vue'
import latestClassifiedData from '../data/latest-classified.json'

// Bundled at build time so the list renders with the first paint
// instead of appearing after a fetch and pushing the page down.
const ads = ref(latestClassifiedData)
</script>