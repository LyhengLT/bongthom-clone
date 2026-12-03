// RSS File
<template>
  <template v-for="item in items" :key="item.link">
    <tr class="rss-info">
      <td>
        <a href="#">
          <img src="/images/feed-icon.gif" width="16" height="16" alt="rss" class="rss-icon">
          {{ item.link }}
        </a>
      </td>
    </tr>
  </template>
</template>

<script setup>
import { ref } from 'vue'
import rssData from '../data/rss.json'

// Bundled at build time so the list renders with the first paint
// instead of appearing after a fetch and pushing the page down.
const items = ref(rssData)
</script>