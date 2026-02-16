<template>
  <header class="fixed top-0 left-0 right-0 z-40 mix-blend-difference">
    <nav class="flex items-center justify-between px-6 py-4 md:px-12">
      <!-- Logo -->
      <a href="#" class="font-anton text-2xl md:text-3xl tracking-wider hover:text-acid transition-colors">
        新极<span class="text-acid">.</span>
      </a>

      <!-- Navigation -->
      <ul class="hidden md:flex items-center gap-8 font-space-mono text-sm">
        <li>
          <a href="#work" class="hover:text-acid transition-colors relative group">
            [作品]
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-acid group-hover:w-full transition-all duration-300"></span>
          </a>
        </li>
        <li>
          <a href="#about" class="hover:text-acid transition-colors relative group">
            [关于]
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-acid group-hover:w-full transition-all duration-300"></span>
          </a>
        </li>
        <li>
          <a href="#contact" class="hover:text-acid transition-colors relative group">
            [联系]
            <span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-acid group-hover:w-full transition-all duration-300"></span>
          </a>
        </li>
      </ul>

      <!-- Mobile Menu Button -->
      <button class="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 group">
        <span class="w-6 h-0.5 bg-white group-hover:bg-acid transition-colors"></span>
        <span class="w-6 h-0.5 bg-white group-hover:bg-acid transition-colors"></span>
        <span class="w-4 h-0.5 bg-white group-hover:bg-acid transition-colors"></span>
      </button>
    </nav>
  </header>
</template>

<script setup>
// 顶部导航组件 - 新野兽主义风格
</script>
