<script setup>
import { ArrowUpRight, Github } from 'lucide-vue-next'
</script>

<template>
  <main>
    <section class="hero section-wrap">
      <div class="hero-copy">
        <div class="eyebrow"><span class="status-dot"></span> SOFTWARE ENGINEERING STUDENT <span class="eyebrow-line"></span> ETHIOPIA</div>
        <h1>Turning ideas<br>into <span class="highlight">digital</span><br>experiences<span class="period">.</span></h1>
        <p class="hero-intro">I'm Amanuel, a software engineering student and self-driven developer interested in building useful things for the web.</p>
        <div class="hero-actions">
          <RouterLink class="button button-primary" to="/projects">Explore my work <ArrowUpRight :size="17" /></RouterLink>
          <RouterLink class="text-link" to="/contact">Let's talk <span>↗</span></RouterLink>
        </div>
        <div class="hero-meta"><span>01 / 05</span><span class="meta-rule"></span><span>DESIGN · CODE · LEARN · REPEAT</span></div>
      </div>
      <div class="hero-art" aria-label="Decorative code illustration">
        <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
        <div class="art-cross cross-one">+</div><div class="art-cross cross-two">+</div>
        <div class="code-card">
          <div class="card-top"><div class="window-dots"><i></i><i></i><i></i></div><span>hello-world.js</span><span class="card-more">•••</span></div>
          <div class="code-content">
            <div><span class="line-no">01</span><span class="code-purple">const</span> <span class="code-green">developer</span> = {</div>
            <div><span class="line-no">02</span>&nbsp;&nbsp;name: <span class="code-yellow">'Amanuel'</span>,</div>
            <div><span class="line-no">03</span>&nbsp;&nbsp;focus: <span class="code-yellow">'building'</span>,</div>
            <div><span class="line-no">04</span>&nbsp;&nbsp;curiosity: <span class="code-orange">Infinity</span>,</div>
            <div><span class="line-no">05</span>&nbsp;&nbsp;status: <span class="code-yellow">'learning'</span></div>
            <div><span class="line-no">06</span>};</div>
            <div class="code-last"><span class="line-no">07</span><span class="code-purple">while</span> (developer) <span class="code-green">keepBuilding</span>();<span class="cursor"></span></div>
          </div>
        </div>
        <div class="art-caption"><span class="caption-star">✳</span><span>Curious by nature.<br>Builder by choice.</span></div>
        <div class="art-index">A / 2026</div>
      </div>
      <a class="scroll-cue" href="#home-next"><span></span> SCROLL TO EXPLORE</a>
    </section>

    <section id="home-next" class="home-intro section-wrap">
      <div class="section-kicker"><span>01</span> / A QUICK INTRODUCTION</div>
      <div class="home-intro-grid">
        <h2>Curious mind.<br><em>Practical builder.</em></h2>
        <div>
          <p>I'm studying Software Engineering while learning beyond the classroom through personal projects. I enjoy exploring web development, APIs, software design, and ideas that solve everyday problems.</p>
          <RouterLink class="inline-link" to="/about">Get to know me <ArrowUpRight :size="16" /></RouterLink>
        </div>
      </div>
    </section>

    <section class="home-featured section-wrap">
      <div class="section-heading">
        <div><div class="section-kicker"><span>02</span> / FEATURED PROJECT</div><h2>Made with <em>curiosity.</em></h2></div>
        <RouterLink class="inline-link" to="/projects">All projects <ArrowUpRight :size="16" /></RouterLink>
      </div>
      <article class="featured-card">
        <div class="featured-art"><span>K.</span><div class="featured-orbit"></div></div>
        <div class="featured-copy">
          <div class="project-type">TELEGRAM MINI APP · ENTERTAINMENT</div>
          <h3>Kinemora</h3>
          <p>A movie discovery experience inspired by familiar movie platforms, built around TMDB data and a clean interface inside Telegram.</p>
          <div class="tag-row"><span>JavaScript</span><span>TMDB API</span><span>Supabase</span><span>Telegram</span></div>
          <a class="project-link" href="https://t.me/kinemorabot" target="_blank" rel="noreferrer">Open project <ArrowUpRight :size="16" /></a>
        </div>
      </article>
    </section>
  </main>
</template>
