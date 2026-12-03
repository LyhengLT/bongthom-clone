<template>
  <template v-for="link in links" :key="link.label">
    <tr v-if="link.img" class="leftinfo" id="facebookicon">
      <td>
        <a :href="link.url" target="_blank">
          <img :src="link.img" alt="Facebook">
          {{ link.label }}
        </a>
      </td>
    </tr>
    <tr v-else class="leftinfo" style="font-weight: bold;">
      <td>
        »<a :href="link.url">{{ link.label }}</a>
        <span v-if="link.extra" v-html="link.extra"></span>
      </td>
    </tr>
  </template>
</template>

<script setup>
import { ref } from 'vue'
import quickLinkData from '../data/quick-link.json'

// Bundled at build time so the list renders with the first paint
// instead of appearing after a fetch and pushing the page down.
const links = ref(quickLinkData)
</script>