<template>
  <div class="post-container">
    <button @click="router.back()" class="back-btn glass-button">← Kembali ke Blog</button>

    <div v-if="loading" class="loading-state glass-panel">
      <div class="spinner"></div>
      <p>Memuat artikel...</p>
    </div>

    <article v-else-if="post" class="post-content glass-panel">
      <header class="post-header">
        <div class="post-meta">
          <span class="post-date">{{ formatDate(post.createdAt) }}</span>
          <span class="post-author">Ditulis oleh {{ post.author || 'Admin' }}</span>
        </div>
        <h1 class="post-title">{{ post.title }}</h1>
      </header>

      <!-- Konten Artikel (Mendukung HTML dasar) -->
      <div class="post-body" v-html="post.content"></div>
    </article>

    <div v-else class="empty-state glass-panel">
      <p>Artikel tidak ditemukan.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'

const route = useRoute()
const router = useRouter()
const post = ref(null)
const loading = ref(true)
let unsubscribe = null

onMounted(() => {
  const docRef = doc(db, 'blog', route.params.id)
  unsubscribe = onSnapshot(docRef, (docSnap) => {
    if (docSnap.exists()) {
      post.value = { id: docSnap.id, ...docSnap.data() }
    } else {
      post.value = null
    }
    loading.value = false
  })
})

onUnmounted(() => { if (unsubscribe) unsubscribe() })

const formatDate = (ts) => {
  if (!ts) return ''
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<style scoped>
.post-container { max-width: 800px; margin: 0 auto; padding: 40px 20px; }

.back-btn { margin-bottom: 24px; font-size: 0.9rem !important; padding: 8px 16px !important; }

.post-content { padding: 48px; }

.post-header { margin-bottom: 40px; border-bottom: 1px solid var(--glass-border); padding-bottom: 24px; }

.post-meta {
  display: flex; justify-content: space-between; font-size: 0.9rem;
  color: var(--text-muted); margin-bottom: 16px;
}
.post-author { font-weight: 600; color: var(--accent-color); }

.post-title {
  font-size: 2.5rem; font-weight: 800; color: var(--text-primary);
  line-height: 1.2; margin: 0;
}

/* Styling untuk konten HTML dari admin */
.post-body {
  font-size: 1.1rem; line-height: 1.8; color: var(--text-content);
}
.post-body p { margin-bottom: 1.5rem; }
.post-body h2 { font-size: 1.8rem; color: var(--text-primary); margin: 2rem 0 1rem 0; }
.post-body h3 { font-size: 1.4rem; color: var(--text-primary); margin: 1.5rem 0 1rem 0; }
.post-body ul, .post-body ol { margin-bottom: 1.5rem; padding-left: 2rem; }
.post-body li { margin-bottom: 0.5rem; }
.post-body blockquote {
  border-left: 4px solid var(--accent-color); padding-left: 16px;
  font-style: italic; color: var(--text-secondary); margin: 1.5rem 0;
}
.post-body img { max-width: 100%; border-radius: 12px; margin: 1.5rem 0; }

.loading-state, .empty-state {
  text-align: center; padding: 60px 20px; color: var(--text-secondary);
  display: flex; flex-direction: column; align-items: center; gap: 16px;
}
.spinner {
  width: 36px; height: 36px; border: 3px solid var(--glass-border);
  border-top-color: var(--accent-color); border-radius: 50%; animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

@media (max-width: 768px) {
  .post-content { padding: 24px; }
  .post-title { font-size: 1.8rem; }
  .post-body { font-size: 1rem; }
}
</style>