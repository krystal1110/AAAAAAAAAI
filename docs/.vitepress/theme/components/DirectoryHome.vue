<script setup>
import directories from '../../generated/directories.json'

const featuredDirectories = directories.slice(0, 3)
</script>

<template>
  <section class="home-lab">
    <div class="hero-panel">
      <p class="eyebrow"><span class="status-dot"></span>Repository index</p>
      <h1>AI 学习笔记</h1>
      <p class="lead">先把 AI 学习内容收拢到 Superpowers，一个入口慢慢长。等目录真的需要拆细，再让首页跟着仓库结构扩展。</p>
      <div class="hero-actions">
        <a class="lab-button primary" href="superpowers/">查看 Superpowers</a>
      </div>
    </div>

    <aside class="hero-board" aria-label="目录看板">
      <article v-for="entry in featuredDirectories" :key="entry.slug" class="board-card">
        <span class="card-kicker">Directory</span>
        <h2>{{ entry.title }}</h2>
        <p>{{ entry.description }}</p>
      </article>
    </aside>
  </section>

  <section class="topic-grid" aria-label="仓库目录">
    <a
      v-for="entry in directories"
      :key="entry.slug"
      :class="['topic-card', entry.accent]"
      :href="entry.href"
    >
      <span>{{ entry.index }}</span>
      <h2>{{ entry.title }}</h2>
      <p>{{ entry.description }}</p>
    </a>
  </section>

  <section class="log-strip">
    <div>
      <p class="section-kicker">Directory map</p>
      <h2>先保留一个分类</h2>
    </div>
    <a href="superpowers/"><strong>Superpowers</strong><span>把工作流、技能和使用心得先集中沉淀。</span></a>
  </section>

  <section class="note-method">
    <p class="section-kicker">How it grows</p>
    <h2>现在先少分类，写起来更轻</h2>
    <div class="method-grid">
      <div><strong>入口</strong><span>目前只有 Superpowers。</span></div>
      <div><strong>内容</strong><span>先记录技能、流程和复盘。</span></div>
      <div><strong>扩展</strong><span>以后新增目录会自动出现。</span></div>
      <div><strong>维护</strong><span>每个目录用 index.md 做入口。</span></div>
    </div>
  </section>
</template>
