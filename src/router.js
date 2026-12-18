import { createRouter, createWebHistory } from 'vue-router'
import Home from './pages/Home.vue'
import About from './pages/About.vue'
import Projects from './pages/Projects.vue'
import Skills from './pages/Skills.vue'
import Contact from './pages/Contact.vue'

const routes = [
  { path: '/', name: 'Home', component: Home, meta: { title: 'Home' } },
  { path: '/about', name: 'About', component: About, meta: { title: 'About' } },
  { path: '/projects', name: 'Projects', component: Projects, meta: { title: 'Projects' } },
  { path: '/skills', name: 'Skills', component: Skills, meta: { title: 'Skills' } },
  { path: '/contact', name: 'Contact', component: Contact, meta: { title: 'Contact' } },
  { path: '/:pathMatch(.*)*', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0, behavior: 'smooth' }
  }
})

router.afterEach((to) => {
  document.title = `${to.meta.title || 'Portfolio'} | Amanuel Nahusenay`
})

export default router
