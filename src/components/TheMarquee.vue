<template>
  <div class="bg-acid text-deep-black py-4 overflow-hidden border-y-raw border-black">
    <div class="marquee-track flex whitespace-nowrap">
      <span
        v-for="(text, index) in repeatedText"
        :key="index"
        class="font-anton text-2xl md:text-3xl uppercase tracking-wider mx-8"
      >
        {{ text }}
      </span>
    </div>
  </div>
</template>

<script setup>
const marqueeText = '创意 • 开发者 • 设计师 • 新野兽主义 • '
const repeatedText = Array(8).fill(marqueeText).join(' ').split(' ')
</script>
