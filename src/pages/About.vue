<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
</script>
<template>
  <main class="page-main section-wrap">
    <div class="page-hero">
      <div class="section-kicker"><span>01</span> / ABOUT ME</div>
      <h1>A little about<br><em>who I am.</em></h1>
      <p class="page-lead">A student, a self-driven learner, and someone who enjoys turning ideas into working software.</p>
    </div>
    <div class="about-page-grid">
      <div class="about-statement"><span class="big-quote">“</span><h2>Curiosity is where good work starts.</h2></div>
      <div class="about-prose">
        <p class="lead">I'm Amanuel, a Software Engineering student with a strong interest in software development and the web.</p>
        <p>I started exploring web development on my own and kept learning by making small projects. That process helped me understand that I enjoy more than just writing code. I like thinking through a problem, shaping an idea, testing it, and improving the result.</p>
        <p>My current interests include frontend development, backend fundamentals, APIs, databases, and artificial intelligence. I am continuing to build my foundation through university coursework and hands-on experiments.</p>
        <p>I believe the best way to learn is to build, make mistakes, understand them, and try again.</p>
        <a class="inline-link" href="https://github.com/amanueltech" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight :size="16" /></a>
      </div>
    </div>
    <div class="about-values">
      <div><span>01</span><h3>Stay curious</h3><p>Keep exploring new ideas and technologies.</p></div>
      <div><span>02</span><h3>Build to learn</h3><p>Turn what I study into practical projects.</p></div>
      <div><span>03</span><h3>Keep improving</h3><p>Learn from feedback and every iteration.</p></div>
    </div>
  </main>
</template>
