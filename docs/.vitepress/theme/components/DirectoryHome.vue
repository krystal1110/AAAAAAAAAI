<script setup>
import directories from '../../generated/directories.json'

const featuredPosts = [
  {
    title: 'Brainstorming：先把需求想清楚',
    href: 'superpowers/brainstorming/',
    description: '第一篇先记录为什么要在实现前澄清目标、范围和成功标准。'
  }
]
</script>

<template>
  <section class="home-lab">
    <div class="hero-panel">
      <p class="eyebrow"><span class="status-dot"></span>Learning blog</p>
      <h1>AI 学习笔记</h1>
      <p class="lead">像博客一样记录 AI 学习过程。先从 Superpowers 分类开始，把每一次工作流练习拆成一篇文章。</p>
      <div class="hero-actions">
        <a class="lab-button primary" href="superpowers/">进入 Superpowers</a>
      </div>
    </div>

    <aside class="hero-board" aria-label="最新文章">
      <a v-for="post in featuredPosts" :key="post.href" class="board-card" :href="post.href">
        <span class="card-kicker">Latest note</span>
        <h2>{{ post.title }}</h2>
        <p>{{ post.description }}</p>
      </a>
    </aside>
  </section>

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
