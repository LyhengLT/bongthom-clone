// JobList
<template>
  <li v-for="job in jobs" :key="job.title">
    <a href="#">
      <img :src="base + (job.isNew ? 'images/new.gif' : 'images/static.png')" alt="">
      <b>{{ job.title }}</b>
    </a>
    <br>
    <em>{{ job.company }}
      <img src="/images/companydetails.png" alt="companydetail">
    </em>
  </li>
</template>

<script setup>
const base = import.meta.env.BASE_URL
import { ref, onMounted } from 'vue'

const jobs = ref([])

onMounted(async () => {
  const res = await fetch(`${import.meta.env.BASE_URL}api/latest-job.json`)
  jobs.value = await res.json()
})
</script>