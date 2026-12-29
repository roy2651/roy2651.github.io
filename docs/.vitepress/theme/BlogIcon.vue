<script setup>
defineProps({ name: { type: String, required: true }, size: { type: Number, default: 18 } })

const paths = {
  arrow: 'M4 12h16m-7-7 7 7-7 7',
  moon: 'M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z',
  sun: 'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  music: 'M9 17V6l11-3v11M9 9l11-3M9 17.5a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0M20 14.5a3 2.5 0 1 1-6 0 3 2.5 0 1 1 6 0',
  calendar: 'M7 5h10q3.5 0 3.5 3.5v9Q20.5 21 17 21H7q-3.5 0-3.5-3.5v-9Q3.5 5 7 5ZM7 3v4m10-4v4M4 10h16m-12 5 2.5 2.5 5-5',
  cube: 'M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  server: 'M5 3h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM5 14h14q2 0 2 2v3q0 2-2 2H5q-2 0-2-2v-3q0-2 2-2ZM7 6.5h1M7 17.5h1',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17.5h7m-3.5-3.5v7',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  pen: 'M14 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-9M10 12l9-9 3 3-9 9-4 1z',
}
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path :d="paths[name]" />
  </svg>
</template>
