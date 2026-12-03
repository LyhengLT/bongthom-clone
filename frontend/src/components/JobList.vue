// JobList
<template>
  <li v-for="job in jobs" :key="job.title">
    <a href="#">
      <img :src="base + (job.isNew ? 'images/new.gif' : 'images/static.png')" width="16" height="16" alt="">
      <b>{{ job.title }}</b>
    </a>
    <br>
    <em>{{ job.company }}
      <img src="/images/companydetails.png" width="16" height="16" alt="companydetail">
    </em>
  </li>
</template>

<script setup>
const base = import.meta.env.BASE_URL
import { ref } from 'vue'
import latestJobData from '../data/latest-job.json'

// Bundled at build time so the list renders with the first paint
// instead of appearing after a fetch and pushing the page down.
const jobs = ref(latestJobData)
</script>