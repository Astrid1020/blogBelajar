<template>
  <div class="materi-container">
    <h1 class="page-title">Materi Ajar</h1>
    <p class="subtitle">Download materi, RPP, dan rangkuman untuk mendukung belajarmu.</p>

    <!-- Loading State -->
    <div v-if="loading" class="glass-panel loading-state">
      <p>Memuat materi...</p>
    </div>

    <template v-else>
      <!-- Filter Kategori -->
      <div class="filter-bar glass-panel">
        <button 
          @click="filterKategori = 'Semua'" 
          :class="['glass-button', { active: filterKategori === 'Semua' }]"
        >
          Semua
        </button>
        <button 
          v-for="kat in kategoriList" 
          :key="kat"
          @click="filterKategori = kat" 
          :class="['glass-button', { active: filterKategori === kat }]"
        >
          {{ kat }}
        </button>
      </div>

      <!-- Daftar Materi -->
      <div v-if="filteredMateri.length === 0" class="glass-panel empty-state">
        <span>📭</span>
        <p>Belum ada materi untuk kategori ini.</p>
      </div>

      <div class="materi-grid">
        <div v-for="item in filteredMateri" :key="item.id" class="glass-panel materi-card">
          <span class="kategori-tag">{{ item.kategori }}</span>
          <h3>{{ item.judul }}</h3>
          <p>{{ item.deskripsi }}</p>
          <a 
            v-if="item.linkDownload && item.linkDownload !== '#'" 
            :href="item.linkDownload" 
            target="_blank" 
            class="glass-button primary download-btn"
          >
            📥 Download Materi
          </a>
          <span v-else class="coming-soon">🔗 Link download segera tersedia</span>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { collection, onSnapshot } from 'firebase/firestore'
import { db } from '../firebase'

const materiList = ref([])
const loading = ref(true)
const filterKategori = ref('Semua')

let unsubscribe = null

onMounted(() => {
  // Subscribe ke collection 'materi' untuk real-time updates
  unsubscribe = onSnapshot(collection(db, 'materi'), (snapshot) => {
    materiList.value = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    loading.value = false
  }, (error) => {
    console.error('Error fetching materi:', error)
    loading.value = false
  })
})

onUnmounted(() => {
  if (unsubscribe) {
    unsubscribe()
  }
})

// Daftar kategori unik
const kategoriList = computed(() => {
  return [...new Set(materiList.value.map(m => m.kategori))]
})

// Filter materi berdasarkan kategori
const filteredMateri = computed(() => {
  if (filterKategori.value === 'Semua') return materiList.value
  return materiList.value.filter(m => m.kategori === filterKategori.value)
})
</script>

<style scoped>
.materi-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
}
.page-title {
  text-align: center;
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 10px;
  letter-spacing: -0.02em;
}
.subtitle {
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 40px;
  font-size: 1.1rem;
}

.loading-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}

/* Filter */
.filter-bar {
  display: flex;
  gap: 10px;
  padding: 16px 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}
.filter-bar .glass-button {
  padding: 8px 18px;
  font-size: 0.9rem;
}
.filter-bar .glass-button.active {
  background: var(--accent-color);
  color: white;
  border-color: var(--accent-color);
}

/* Grid */
.materi-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}
.materi-card {
  padding: 30px;
  display: flex;
  flex-direction: column;
}
.materi-card h3 {
  margin: 12px 0 10px 0;
  font-size: 1.2rem;
}
.materi-card p {
  color: var(--text-secondary);
  line-height: 1.6;
  flex-grow: 1;
}
.kategori-tag {
  display: inline-block;
  background: rgba(0, 113, 227, 0.1);
  color: var(--accent-color);
  padding: 4px 12px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  align-self: flex-start;
}
.download-btn {
  margin-top: 16px;
  text-align: center;
  text-decoration: none;
}
.coming-soon {
  margin-top: 16px;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}
.empty-state span { font-size: 3rem; display: block; margin-bottom: 10px; }

@media (max-width: 768px) {
  .page-title { font-size: 2.2rem; }
  .materi-grid { grid-template-columns: 1fr; }
}
</style>