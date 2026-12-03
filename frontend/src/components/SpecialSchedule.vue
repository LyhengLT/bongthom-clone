// SpecialSchedule
<template>
  <template v-for="link in items" :key="link.label">
    <tr class="leftinfo">
      <td>»<a :href="link.url">{{ link.label }} ({{ link.count }})</a></td>
    </tr>
  </template>
</template>

<script setup>
import { ref } from 'vue'
import specialScheduleData from '../data/special-schedule.json'

// Bundled at build time so the list renders with the first paint
// instead of appearing after a fetch and pushing the page down.
const items = ref(specialScheduleData)
</script>