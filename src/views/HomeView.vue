<template>
  <div class="blog-container">
    <!-- Hero Section Blog -->
    <header class="blog-hero glass-panel">
      <div class="hero-content">
        <span class="hero-tag">Ruang Belajar & Berbagi</span>
        <h1 class="hero-title">Halo, Saya Astrid Enggar 👋</h1>
        <p class="hero-desc">
          Selamat datang di blog pribadi saya. Di sini saya berbagi materi ajar, 
          tutorial coding, dan pengalaman seputar dunia pendidikan dan teknologi. 
          Selamat membaca!
        </p>
        <div class="hero-stats">
          <div class="stat">
            <strong>{{ materiList.length }}</strong>
            <span>Materi</span>
          </div>
          <div class="stat">
            <strong>{{ kategoriCount }}</strong>
            <span>Topik</span>
          </div>
        </div>
      </div>
    </header>

    <!-- Feed Materi Terbaru -->
    <section class="blog-feed">
      <div class="section-header">
        <h2 class="section-title">Tulisan Terbaru</h2>
        <p class="section-subtitle">Materi dan tutorial yang baru saja dipublikasikan.</p>
      </div>

      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Memuat tulisan...</p>
      </div>

      <div v-else-if="sortedMateri.length === 0" class="empty-state glass-panel">
        <p>Belum ada tulisan yang dipublikasikan.</p>
      </div>

      <!-- List Artikel Blog -->
      <div class="post-list">
        <article v-for="item in sortedMateri" :key="item.id" class="post-card glass-panel">
          <div class="post-meta">
            <span class="post-category">{{ item.kategori }}</span>
            <span class="post-date" v-if="item.createdAt">
              {{ formatDate(item.createdAt) }}
            </span>
          </div>
          
          <h3 class="post-title">{{ item.judul }}</h3>
          <p class="post-excerpt">{{ item.deskripsi }}</p>
          
          <div class="post-actions">
            <a 
              v-if="item.linkDownload && item.linkDownload !== '#'" 
              :href="item.linkDownload" 
              target="_blank" 
              class="glass-button primary"
            >
              📥 Download Materi
            </a>
            <span v-else class="read-more">Baca Selengkapnya →</span>
          </div>
        </article>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'

const materiList = ref([])
const loading = ref(true)

let unsubscribe = null

onMounted(() => {
  unsubscribe = onSnapshot(collection(db, 'materi'), (snapshot) => {
    materiList.value = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    loading.value = false
  }, (error) => {
    console.error('Error:', error)
    loading.value = false
  })
})

onUnmounted(() => {
  if (unsubscribe) unsubscribe()
})

// Urutkan berdasarkan tanggal terbaru (jika ada createdAt)
const sortedMateri = computed(() => {
  return [...materiList.value].sort((a, b) => {
    const dateA = a.createdAt?.seconds || 0
    const dateB = b.createdAt?.seconds || 0
    return dateB - dateA
  })
})

const kategoriCount = computed(() => {
  return new Set(materiList.value.map(m => m.kategori)).size
})

// Format tanggal dari Firestore Timestamp
const formatDate = (timestamp) => {
  if (!timestamp) return ''
  const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
  return date.toLocaleDateString('id-ID', { 
    day: 'numeric', 
    month: 'long', 
    year: 'numeric' 
  })
}
</script>

<style scoped>
.blog-container {
  max-width: 800px; /* Lebar ideal untuk membaca blog */
  margin: 0 auto;
  padding: 40px 20px;
}

/* Hero Section */
.blog-hero {
  padding: 60px 40px;
  text-align: center;
  margin-bottom: 60px;
  border: 1px solid var(--glass-border-subtle);
}

.hero-tag {
  display: inline-block;
  background: var(--accent-soft);
  color: var(--accent-color);
  padding: 6px 16px;
  border-radius: 99px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 20px;
  border: 1px solid var(--accent-color);
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.hero-desc {
  font-size: 1.15rem;
  color: var(--text-content);
  line-height: 1.7;
  max-width: 600px;
  margin: 0 auto 32px auto;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--glass-border-subtle);
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat strong {
  font-size: 1.5rem;
  color: var(--accent-color);
  font-weight: 700;
}

.stat span {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

/* Blog Feed */
.section-header {
  margin-bottom: 32px;
  padding-bottom: 16px;
  border-bottom: 2px solid var(--accent-color);
}

.section-title {
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.section-subtitle {
  color: var(--text-secondary);
  font-size: 1rem;
}

/* Post List */
.post-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.post-card {
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: all 0.3s ease;
}

.post-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent-color);
}

.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.post-category {
  background: var(--accent-soft);
  color: var(--accent-color);
  padding: 4px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  border: 1px solid var(--accent-color);
}

.post-date {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.post-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
  margin: 0;
}

.post-excerpt {
  color: var(--text-content);
  line-height: 1.7;
  font-size: 1.05rem;
  margin: 0;
}

.post-actions {
  margin-top: 8px;
}

.read-more {
  color: var(--accent-color);
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.2s;
}

.read-more:hover {
  text-decoration: underline;
}

/* Loading & Empty */
.loading-state, .empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--glass-border-subtle);
  border-top-color: var(--accent-color);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

@media (max-width: 768px) {
  .hero-title { font-size: 2.2rem; }
  .blog-hero { padding: 40px 24px; }
  .post-card { padding: 24px; }
}
</style>