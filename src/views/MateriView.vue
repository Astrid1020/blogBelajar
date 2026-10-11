<template>
  <div class="materi-container">
    <!-- Header dengan Info Filter Aktif -->
    <header class="materi-header glass-panel">
      <h1 class="page-title">{{ pageTitle }}</h1>
      <p class="page-subtitle">{{ pageSubtitle }}</p>
    </header>

    <!-- Filter Kategori -->
    <div class="filter-bar">
      <button 
        @click="setFilter('Semua')" 
        :class="['filter-btn', { active: activeFilter === 'Semua' }]"
      >
        Semua Topik
      </button>
      <button 
        v-for="kat in kategoriList" 
        :key="kat"
        @click="setFilter(kat)" 
        :class="['filter-btn', { active: activeFilter === kat }]"
      >
        {{ kat }}
      </button>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading-state glass-panel">
      <div class="spinner"></div>
      <p>Memuat materi...</p>
    </div>

    <!-- Empty State -->
    <div v-else-if="filteredMateri.length === 0" class="empty-state glass-panel">
      <span class="empty-icon">📭</span>
      <p>Belum ada materi{{ activeFilter !== 'Semua' ? ' untuk topik "' + activeFilter + '"' : '' }}.</p>
    </div>

    <!-- Grid Materi -->
    <div v-else class="materi-grid">
      <article v-for="item in filteredMateri" :key="item.id" class="materi-card glass-panel">
        <div class="card-header">
          <span class="card-category">{{ item.kategori }}</span>
          <span class="card-date" v-if="item.createdAt">{{ formatDate(item.createdAt) }}</span>
        </div>
        <h3 class="card-title">{{ item.judul }}</h3>
        <p class="card-desc">{{ item.deskripsi }}</p>
        <div class="card-footer">
          <a 
            v-if="item.linkDownload && item.linkDownload !== '#'" 
            :href="item.linkDownload" 
            target="_blank" 
            class="glass-button primary small-btn"
          >
            📥 Download Materi
          </a>
          <span v-else class="coming-soon">🔗 Link download segera tersedia</span>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'

const route = useRoute()
const materiList = ref([])
const loading = ref(true)
const activeFilter = ref('Semua')

let unsubscribe = null

// Judul & subtitle dinamis berdasarkan filter
const pageTitle = computed(() => {
  if (activeFilter.value === 'Semua') return 'Arsip Materi'
  return activeFilter.value
})

const pageSubtitle = computed(() => {
  if (activeFilter.value === 'Semua') {
    return 'Kumpulan semua materi ajar dari berbagai topik.'
  }
  return `Materi-materi pilihan untuk topik ${activeFilter.value}.`
})

onMounted(() => {
  unsubscribe = onSnapshot(collection(db, 'materi'), (snapshot) => {
    materiList.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    loading.value = false
    
    // Cek query parameter dari dropdown menu
    if (route.query.kategori) {
      activeFilter.value = route.query.kategori
    }
  })
})

onUnmounted(() => { 
  if (unsubscribe) unsubscribe() 
})

// Update saat route berubah
watch(() => route.query, (q) => {
  if (q.kategori) {
    activeFilter.value = q.kategori
  } else {
    activeFilter.value = 'Semua'
  }
})

const kategoriList = computed(() => {
  // Urutan tetap sesuai topik yang diinginkan
  const urutan = ['Dasar-Dasar PPLG', 'PBTGM', 'KIK']
  const existing = [...new Set(materiList.value.map(m => m.kategori))]
  return urutan.filter(k => existing.includes(k)).concat(
    existing.filter(k => !urutan.includes(k))
  )
})

const setFilter = (k) => { 
  activeFilter.value = k 
}

const filteredMateri = computed(() => {
  let res = materiList.value
  if (activeFilter.value !== 'Semua') {
    res = res.filter(m => m.kategori === activeFilter.value)
  }
  return res.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
})

const formatDate = (ts) => {
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}
</script>

<style scoped>
.materi-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
}

.materi-header {
  padding: 40px;
  text-align: center;
  margin-bottom: 40px;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.page-subtitle {
  color: var(--text-secondary);
  font-size: 1.1rem;
}

/* Filter Bar */
.filter-bar {
  display: flex;
  gap: 10px;
  margin-bottom: 32px;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-btn {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  color: var(--text-content);
  padding: 8px 20px;
  border-radius: 99px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: var(--accent-color);
  color: var(--accent-color);
}

.filter-btn.active {
  background: var(--accent-color);
  color: white;
  border-color: var(--accent-color);
}

/* Grid */
.materi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.materi-card {
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: all 0.3s ease;
}

.materi-card:hover {
  transform: translateY(-4px);
  border-color: var(--accent-color);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.card-category {
  background: var(--accent-soft);
  color: var(--accent-color);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid var(--accent-color);
}

.card-date {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
  margin: 0;
}

.card-desc {
  color: var(--text-content);
  font-size: 0.95rem;
  line-height: 1.6;
  flex-grow: 1;
  margin: 0;
}

.card-footer {
  margin-top: 8px;
}

.small-btn {
  padding: 8px 16px !important;
  font-size: 0.85rem !important;
}

.coming-soon {
  color: var(--text-secondary);
  font-size: 0.9rem;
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

.empty-icon {
  font-size: 3rem;
}

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--glass-border);
  border-top-color: var(--accent-color);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

@media (max-width: 768px) {
  .page-title { font-size: 2rem; }
  .materi-grid { grid-template-columns: 1fr; }
  .materi-header { padding: 30px 20px; }
}
</style>