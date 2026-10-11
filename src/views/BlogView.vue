<template>
  <div class="blog-container">
    <header class="blog-header glass-panel">
      <h1 class="page-title">Blog & Artikel</h1>
      <p class="page-subtitle">Pemikiran, tutorial, dan kabar terbaru seputar pendidikan.</p>
    </header>

    <div v-if="loading" class="loading-state glass-panel">
      <div class="spinner"></div>
      <p>Memuat artikel...</p>
    </div>

    <div v-else-if="blogList.length === 0" class="empty-state glass-panel">
      <span>📝</span>
      <p>Belum ada artikel yang dipublikasikan.</p>
    </div>

    <div v-else class="blog-grid">
      <article v-for="post in blogList" :key="post.id" class="blog-card glass-panel">
        <div class="card-meta">
          <span class="card-date">{{ formatDate(post.createdAt) }}</span>
          <span class="card-author">Oleh {{ post.author || 'Admin' }}</span>
        </div>
        
        <h2 class="card-title" @click="openPost(post.id)">{{ post.title }}</h2>
        <p class="card-excerpt">{{ post.excerpt }}</p>
        
        <button @click="openPost(post.id)" class="read-more-btn">
          Baca Selengkapnya →
        </button>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore'
import { db } from '../firebase'

const router = useRouter()
const blogList = ref([])
const loading = ref(true)
let unsubscribe = null

onMounted(() => {
  const q = query(collection(db, 'blog'), orderBy('createdAt', 'desc'))
  unsubscribe = onSnapshot(q, (snapshot) => {
    blogList.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    loading.value = false
  }, (error) => {
    console.error('Error:', error)
    loading.value = false
  })
})

onUnmounted(() => { if (unsubscribe) unsubscribe() })

const openPost = (id) => {
  router.push(`/blog/${id}`)
}

const formatDate = (ts) => {
  if (!ts) return ''
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
}
</script>

<style scoped>
.blog-container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }

.blog-header { padding: 40px; text-align: center; margin-bottom: 40px; }
.page-title { font-size: 2.5rem; font-weight: 800; color: var(--text-primary); margin-bottom: 8px; }
.page-subtitle { color: var(--text-secondary); font-size: 1.1rem; }

.blog-grid { display: flex; flex-direction: column; gap: 24px; }

.blog-card {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.3s ease;
  cursor: default;
}

.blog-card:hover { transform: translateY(-4px); border-color: var(--accent-color); }

.card-meta {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.card-author { font-weight: 600; color: var(--accent-color); }

.card-title {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
  margin: 0;
  cursor: pointer;
  transition: color 0.2s;
}

.card-title:hover { color: var(--accent-color); }

.card-excerpt {
  color: var(--text-content);
  font-size: 1rem;
  line-height: 1.7;
  margin: 0;
}

.read-more-btn {
  background: none;
  border: none;
  color: var(--accent-color);
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  padding: 0;
  margin-top: 8px;
  align-self: flex-start;
  transition: all 0.2s;
}

.read-more-btn:hover { text-decoration: underline; transform: translateX(4px); }

.loading-state, .empty-state {
  text-align: center; padding: 60px 20px; color: var(--text-secondary);
  display: flex; flex-direction: column; align-items: center; gap: 16px;
}
.empty-state span { font-size: 3rem; }
.spinner {
  width: 36px; height: 36px; border: 3px solid var(--glass-border);
  border-top-color: var(--accent-color); border-radius: 50%; animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

@media (max-width: 768px) {
  .page-title { font-size: 2rem; }
  .blog-card { padding: 24px; }
}
</style>