<script setup>
import { ref, watch, onMounted } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { Github, Menu, X, Sun, Moon, ArrowUp } from 'lucide-vue-next'

const menuOpen = ref(false)
const route = useRoute()
const theme = ref(localStorage.getItem('amanuel-theme') || 'dark')

function applyTheme(value) {
  theme.value = value
  document.documentElement.setAttribute('data-theme', value)
  localStorage.setItem('amanuel-theme', value)
}
function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
}
function closeMenu() {
  menuOpen.value = false
}
function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
watch(() => route.fullPath, closeMenu)
onMounted(() => applyTheme(theme.value))
</script>

<template>
  <div class="site-shell">
    <header class="topbar">
      <RouterLink class="brand" to="/" @click="closeMenu">
        <span class="brand-mark">A</span><span>Amanuel<span class="brand-dot">.</span></span>
      </RouterLink>

      <button class="mobile-toggle" type="button" :aria-label="menuOpen ? 'Close menu' : 'Open menu'" @click="menuOpen = !menuOpen">
        <X v-if="menuOpen" :size="21" /><Menu v-else :size="21" />
      </button>

      <nav :class="{ 'nav-open': menuOpen }">
        <RouterLink to="/" exact-active-class="active">Home</RouterLink>
        <RouterLink to="/about" active-class="active">About</RouterLink>
        <RouterLink to="/projects" active-class="active">Projects</RouterLink>
        <RouterLink to="/skills" active-class="active">Skills</RouterLink>
        <RouterLink to="/contact" active-class="active">Contact</RouterLink>
        <button class="theme-toggle" type="button" @click="toggleTheme" :aria-label="theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'" :title="theme === 'dark' ? 'Light theme' : 'Dark theme'">
          <Sun v-if="theme === 'dark'" :size="16" /><Moon v-else :size="16" />
          <span>{{ theme === 'dark' ? 'Light' : 'Dark' }}</span>
        </button>
        <a class="nav-cta" href="https://github.com/amanueltech" target="_blank" rel="noreferrer">GitHub <Github :size="15" /></a>
      </nav>
    </header>

    <RouterView />

    <footer class="footer section-wrap">
      <RouterLink class="brand" to="/"><span class="brand-mark">A</span><span>Amanuel<span class="brand-dot">.</span></span></RouterLink>
      <span class="footer-copy">Designed & built with curiosity · © {{ new Date().getFullYear() }} Amanuel Nahusenay</span>
      <button class="back-top" type="button" @click="scrollTop">BACK TO TOP ↑</button>
    </footer>
  </div>
</template>
