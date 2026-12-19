<script setup>
import { ref } from 'vue'
import { Github, Linkedin, Send, CheckCircle2, AlertCircle, Mail } from 'lucide-vue-next'

const form = ref({ name: '', email: '', message: '' })
const sending = ref(false)
const formState = ref({ type: '', text: '' })

async function submitForm() {
  if (!form.value.name.trim() || !form.value.email.trim() || !form.value.message.trim()) {
    formState.value = { type: 'error', text: 'Please fill in all three fields.' }
    return
  }
  sending.value = true
  formState.value = { type: '', text: '' }
  try {
    const response = await fetch('https://amanuel-6d2s.onrender.com/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form.value)
    })
    const result = await response.json()
    if (!response.ok) throw new Error(result.message || 'Something went wrong.')
    formState.value = { type: 'success', text: result.message || 'Message sent. Thanks for reaching out!' }
    form.value = { name: '', email: '', message: '' }
  } catch (error) {
    formState.value = { type: 'error', text: error.message || 'Could not send your message. Please try again.' }
  } finally {
    sending.value = false
  }
}
</script>
<template>
  <main class="page-main section-wrap">
    <div class="page-hero">
      <div class="section-kicker"><span>04</span> / CONTACT</div>
      <h1>Let's start a<br><em>conversation.</em></h1>
      <p class="page-lead">Have a question, an idea, or just want to connect? Send me a message.</p>
    </div>
    <div class="contact-page-grid">
      <div class="contact-direct">
        <h2>Say hello<span>.</span></h2>
        <p>I'm open to connecting with people, sharing ideas, and exploring interesting projects.</p>
        <a href="https://github.com/amanueltech" target="_blank" rel="noreferrer"><Github :size="19" /> GitHub <span>↗</span></a>
        <a href="https://linkr.ee/amanuel_nahusenay" target="_blank" rel="noreferrer">Linktree <span>↗</span></a>
        <div class="contact-small-note"><Mail :size="17" /> You can also find me through my GitHub profile.</div>
      </div>
      <form class="contact-form contact-page-form" @submit.prevent="submitForm">
        <label>Your name<input v-model="form.name" type="text" placeholder="What should I call you?" required maxlength="80"></label>
        <label>Email address<input v-model="form.email" type="email" placeholder="you@example.com" required maxlength="160"></label>
        <label>Your message<textarea v-model="form.message" rows="5" placeholder="Tell me what's on your mind..." required maxlength="3000"></textarea></label>
        <button class="button button-primary send-button" type="submit" :disabled="sending">{{ sending ? 'Sending...' : 'Send message' }} <Send :size="16" /></button>
        <p v-if="formState.text" class="form-feedback" :class="formState.type"><CheckCircle2 v-if="formState.type === 'success'" :size="16" /><AlertCircle v-else :size="16" />{{ formState.text }}</p>
        <p class="form-hint">Email delivery requires SMTP settings in the server environment.</p>
      </form>
    </div>
  </main>
</template>
