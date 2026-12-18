<script setup>
import { ArrowUpRight, Github } from 'lucide-vue-next'
const projects = [
  { number: '01', name: 'Kinemora', type: 'TELEGRAM MINI APP · ENTERTAINMENT', description: 'A movie discovery experience inspired by familiar movie platforms, built around TMDB data and a clean interface inside Telegram.', stack: ['JavaScript', 'TMDB API', 'Supabase', 'Telegram Bot API'], url: 'https://t.me/kinemorabot', label: 'Open project', mark: 'K.', tone: 'lime' },
  { number: '02', name: 'Personal Portfolio', type: 'WEB DEVELOPMENT · PERSONAL', description: 'A personal website to share my work, learning journey, and experiments with modern web technologies.', stack: ['Vue.js', 'Vite', 'JavaScript', 'CSS'], url: 'https://github.com/amanueltech/portfolio', label: 'View source', mark: 'P.', tone: 'blue' },
  { number: '03', name: 'FireCall', type: 'APP CONCEPT · REAL-TIME COMMUNICATION', description: 'An experimental voice communication project exploring how a lightweight app can connect people in real time.', stack: ['JavaScript', 'Firebase', 'Web technologies'], url: 'https://github.com/amanueltech', label: 'Explore GitHub', mark: 'F.', tone: 'orange' }
]
</script>
<template>
  <main class="page-main section-wrap">
    <div class="page-hero">
      <div class="section-kicker"><span>02</span> / SELECTED WORK</div>
      <h1>Ideas turned<br>into <em>projects.</em></h1>
      <p class="page-lead">A collection of experiments and things I've worked on while learning and building.</p>
    </div>
    <div class="project-list project-list-page">
      <article v-for="project in projects" :key="project.number" class="project-card" :class="`accent-${project.tone}`">
        <div class="project-visual"><div class="project-glow"></div><span class="project-mark">{{ project.mark }}</span><span class="project-number">{{ project.number }}</span><div class="visual-orbit"></div></div>
        <div class="project-info">
          <div class="project-type">{{ project.type }}</div><h3>{{ project.name }}</h3><p>{{ project.description }}</p>
          <div class="tag-row"><span v-for="tag in project.stack" :key="tag">{{ tag }}</span></div>
          <a class="project-link" :href="project.url" target="_blank" rel="noreferrer">{{ project.label }} <ArrowUpRight :size="16" /></a>
        </div>
        <div class="project-arrow"><ArrowUpRight :size="20" /></div>
      </article>
    </div>
    <div class="github-note"><Github :size="19" /><span>More experiments and code are on GitHub.</span><a href="https://github.com/amanueltech" target="_blank" rel="noreferrer">Visit profile <ArrowUpRight :size="14" /></a></div>
  </main>
</template>
