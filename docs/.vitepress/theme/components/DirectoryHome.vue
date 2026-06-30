<script setup>
import directories from '../../generated/directories.json'

const featuredDirectories = directories.slice(0, 3)
</script>

<template>
  <section class="home-lab">
    <div class="hero-panel">
      <p class="eyebrow"><span class="status-dot"></span>Repository index</p>
      <h1>AI 学习笔记</h1>
      <p class="lead">按 GitHub 仓库目录整理 AI 学习材料。分类不用一次想清楚，目录怎么生长，首页就怎么呈现。</p>
      <div class="hero-actions">
        <a class="lab-button primary" href="start-here/">开始学习</a>
        <a class="lab-button secondary" href="logs/">查看日志</a>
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
      <h2>按目录组织</h2>
    </div>
    <a href="superpowers/"><strong>Superpowers</strong><span>把工作流、技能和使用心得单独沉淀。</span></a>
    <a href="tools/"><strong>Tools</strong><span>记录 Codex、Cursor、CLI 和自动化工具链。</span></a>
  </section>

  <section class="note-method">
    <p class="section-kicker">How it grows</p>
    <h2>新增分类时，只需要新增一个目录</h2>
    <div class="method-grid">
      <div><strong>目录</strong><span>在 docs 下新建一级目录。</span></div>
      <div><strong>入口</strong><span>给目录加一个 index.md。</span></div>
      <div><strong>标题</strong><span>首页会读取第一个一级标题。</span></div>
      <div><strong>说明</strong><span>首页会读取标题后的第一段内容。</span></div>
    </div>
  </section>
</template>
