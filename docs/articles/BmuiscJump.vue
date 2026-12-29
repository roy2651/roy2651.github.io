<script setup>
import { computed, ref } from 'vue'

const seconds = ref(225)
const target = ref(8)
const time = computed(() =>
  `${Math.floor(seconds.value / 60)}:${String(seconds.value % 60).padStart(2, '0')}`
)
const query = computed(() => {
  const params = new URLSearchParams()
  if (target.value > 1) params.set('p', target.value)
  if (target.value === 8 && seconds.value >= 5) params.set('t', seconds.value)
  return params.toString() ? `?${params}` : ''
})
</script>

<template>
  <div class="jump-demo">
    <label for="bmuisc-position">
      P8 播放进度
      <strong>{{ time }}</strong>
    </label>
    <input
      id="bmuisc-position"
      v-model.number="seconds"
      type="range"
      min="0"
      max="300"
      :aria-valuetext="time"
    />
    <div class="targets" role="group" aria-label="选择要打开的分 P">
      打开原视频
      <button
        v-for="page in [1, 3, 8]"
        :key="page"
        type="button"
        :aria-pressed="target === page"
        @click="target = page"
      >P{{ page }}</button>
    </div>
    <output aria-label="示例地址">https://www.bilibili.com/<wbr>video/BVxxxxxxxxxx/<b>{{ query }}</b></output>
  </div>
</template>

<style scoped>
.jump-demo {
  margin: 24px 0;
  padding: 18px 20px;
  background: var(--vp-c-bg-soft);
  border-radius: 12px;
  font-size: 14px;
}
label, .targets {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
strong {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
input {
  width: 100%;
  margin: 8px 0 16px;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}
button {
  padding: 6px 12px;
  border-radius: 6px;
  background: var(--vp-c-bg);
  font-weight: 600;
}
button[aria-pressed="true"] {
  color: var(--vp-button-brand-text);
  background: var(--vp-button-brand-bg);
}
output {
  display: block;
  margin-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  padding-top: 12px;
  font: 14px/1.6 var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
  overflow-wrap: anywhere;
}
b {
  color: var(--vp-c-brand-1);
  white-space: nowrap;
}
</style>
