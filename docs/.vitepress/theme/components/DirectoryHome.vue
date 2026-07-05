<script setup>
import directories from '../../generated/directories.json'
</script>

<template>
  <section class="topic-grid" aria-label="分类">
    <a
      v-for="entry in directories"
      :key="entry.slug"
      :class="['topic-card', entry.accent]"
      :href="entry.href"
    >
      <span>Category</span>
      <h2>{{ entry.title }}</h2>
      <p>{{ entry.description }}</p>
    </a>
  </section>
</template>
