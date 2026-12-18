<script setup>
import { Code2, Layers3, Smartphone, Sparkles } from 'lucide-vue-next'
const skills = [
  { title: 'Frontend', detail: 'Building responsive interfaces and interactive web experiences.', tags: ['HTML', 'CSS', 'JavaScript', 'Vue.js', 'Vite'], icon: Code2 },
  { title: 'Backend & data', detail: 'Learning to connect applications to APIs, services, and databases.', tags: ['Node.js', 'Express', 'Supabase', 'Firebase'], icon: Layers3 },
  { title: 'Programming', detail: 'Strengthening the fundamentals through coursework and personal projects.', tags: ['C++', 'OOP', 'Data Structures', 'Problem Solving'], icon: Smartphone },
  { title: 'Tools', detail: 'Turning ideas into working projects and shipping them online.', tags: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Replit'], icon: Sparkles }
]
</script>
<template>
  <main class="page-main section-wrap">
    <div class="page-hero">
      <div class="section-kicker"><span>03</span> / SKILLS & TOOLS</div>
      <h1>Learning by<br><em>doing.</em></h1>
      <p class="page-lead">Technologies and tools I'm using, exploring, and improving with. This is a learning journey, not a list of claims.</p>
    </div>
    <div class="skills-grid skills-grid-page">
      <article v-for="(skill, index) in skills" :key="skill.title" class="skill-card">
        <div class="skill-top"><span>0{{ index + 1 }}</span><component :is="skill.icon" :size="21" /></div>
        <h3>{{ skill.title }}</h3><p>{{ skill.detail }}</p>
        <div class="skill-tags"><span v-for="tag in skill.tags" :key="tag">{{ tag }}</span></div>
      </article>
    </div>
    <div class="learning-note"><span class="note-icon">✳</span><p><strong>My approach:</strong> learn the fundamentals, build something real, then improve it.</p></div>
  </main>
</template>
