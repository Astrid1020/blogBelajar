<template>
  <div class="dashboard-container">
    <!-- Header -->
    <header class="dashboard-header glass-panel">
      <div>
        <h1>📊 Dashboard Admin</h1>
        <p>Kelola materi ajar untuk web profilmu</p>
      </div>
      <div class="header-actions">
        <router-link to="/admin/blog" class="glass-button">📝 Kelola Blog</router-link>
        <router-link to="/materi" class="glass-button">👁️ Lihat Web</router-link>
        <button @click="logout" class="glass-button logout-btn"> Logout</button>
      </div>
    </header>

    <!-- Stats -->
    <div class="stats-row">
      <div class="glass-panel stat-card">
        <span class="stat-icon">📚</span>
        <div>
          <h3>{{ materiList.length }}</h3>
          <p>Total Materi</p>
        </div>
      </div>
      <div class="glass-panel stat-card">
        <span class="stat-icon">📂</span>
        <div>
          <h3>{{ kategoriCount }}</h3>
          <p>Topik Aktif</p>
        </div>
      </div>
    </div>

    <!-- Action Bar -->
    <div class="action-bar">
      <h2>Daftar Materi</h2>
      <button @click="openForm()" class="glass-button primary">
        ➕ Tambah Materi Baru
      </button>
    </div>

    <!-- Form Modal -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="glass-panel modal-content">
        <h3>{{ editingId ? '✏️ Edit Materi' : '➕ Tambah Materi Baru' }}</h3>
        <form @submit.prevent="saveMateri" class="materi-form">
          <div class="form-group">
            <label>Judul Materi</label>
            <input v-model="form.judul" placeholder="Contoh: Bab 1 - Pengenalan Algoritma" required />
          </div>
          
          <!-- DROPDOWN KATEGORI (3 TOPIK TETAP) -->
          <div class="form-group">
            <label>Topik / Kategori</label>
            <select v-model="form.kategori" required>
              <option value="" disabled>Pilih Topik</option>
              <option value="Dasar-Dasar PPLG">Dasar-Dasar PPLG</option>
              <option value="PBTGM">PBTGM</option>
              <option value="KIK">KIK</option>
            </select>
          </div>
          
          <div class="form-group">
            <label>Deskripsi</label>
            <textarea v-model="form.deskripsi" rows="3" placeholder="Jelaskan isi materi secara singkat..." required></textarea>
          </div>
          
          <div class="form-group">
            <label>Link Download (Google Drive / dll)</label>
            <input v-model="form.linkDownload" placeholder="https://drive.google.com/..." />
          </div>
          
          <div class="form-actions">
            <button type="button" @click="showForm = false" class="glass-button">Batal</button>
            <button type="submit" class="glass-button primary" :disabled="saving">
              {{ saving ? 'Menyimpan...' : (editingId ? '💾 Simpan Perubahan' : '✅ Tambah Materi') }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Daftar Materi -->
    <div class="glass-panel table-wrapper">
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Memuat data...</p>
      </div>
      <div v-else-if="materiList.length === 0" class="empty-state">
        <span>📭</span>
        <p>Belum ada materi. Klik "Tambah Materi Baru" untuk memulai!</p>
      </div>
      <div v-else class="materi-list">
        <div v-for="item in materiList" :key="item.id" class="materi-row">
          <div class="materi-info">
            <h4>{{ item.judul }}</h4>
            <span class="kategori-tag">{{ item.kategori }}</span>
            <p>{{ item.deskripsi }}</p>
          </div>
          <div class="materi-actions">
            <button @click="openForm(item)" class="glass-button edit-btn">✏️ Edit</button>
            <button @click="deleteMateri(item.id)" class="glass-button delete-btn">🗑️ Hapus</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from 'firebase/firestore'
import { signOut } from 'firebase/auth'
import { db, auth } from '../firebase'

const router = useRouter()
const materiList = ref([])
const loading = ref(true)
const showForm = ref(false)
const editingId = ref(null)
const saving = ref(false)
const form = ref({ judul: '', kategori: '', deskripsi: '', linkDownload: '' })

let unsubscribe = null

onMounted(() => {
  const user = auth.currentUser
  if (!user) {
    router.push('/admin/login')
    return
  }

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

const kategoriCount = computed(() => {
  return new Set(materiList.value.map(m => m.kategori)).size
})

const openForm = (item = null) => {
  if (item) {
    editingId.value = item.id
    form.value = { 
      judul: item.judul, 
      kategori: item.kategori, 
      deskripsi: item.deskripsi, 
      linkDownload: item.linkDownload || '' 
    }
  } else {
    editingId.value = null
    form.value = { judul: '', kategori: '', deskripsi: '', linkDownload: '' }
  }
  showForm.value = true
}

const saveMateri = async () => {
  saving.value = true
  try {
    if (editingId.value) {
      await updateDoc(doc(db, 'materi', editingId.value), {
        ...form.value,
        updatedAt: new Date()
      })
    } else {
      await addDoc(collection(db, 'materi'), {
        ...form.value,
        createdAt: new Date()
      })
    }
    showForm.value = false
  } catch (error) {
    console.error('Error:', error)
    alert('Gagal menyimpan: ' + error.message)
  } finally {
    saving.value = false
  }
}

const deleteMateri = async (id) => {
  if (confirm('Yakin ingin menghapus materi ini?')) {
    try {
      await deleteDoc(doc(db, 'materi', id))
    } catch (error) {
      alert('Gagal menghapus: ' + error.message)
    }
  }
}

const logout = async () => {
  try {
    await signOut(auth)
    router.push('/admin/login')
  } catch (error) {
    console.error('Error:', error)
  }
}
</script>

<style scoped>
.dashboard-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px;
  margin-bottom: 30px;
}

.dashboard-header h1 { margin: 0 0 5px 0; font-size: 1.8rem; color: var(--text-primary); }
.dashboard-header p { margin: 0; color: var(--text-secondary); }
.header-actions { display: flex; gap: 10px; }
.logout-btn:hover { background: rgba(211, 47, 47, 0.1) !important; color: #d32f2f !important; border-color: #d32f2f !important; }

.stats-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 30px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 30px;
}

.stat-icon { font-size: 2.5rem; }
.stat-card h3 { margin: 0; font-size: 2rem; color: var(--accent-color); }
.stat-card p { margin: 0; color: var(--text-secondary); font-size: 0.9rem; }

.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.action-bar h2 { margin: 0; font-size: 1.4rem; color: var(--text-primary); }

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  width: 100%;
  max-width: 550px;
  padding: 40px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-content h3 { margin-top: 0; font-size: 1.4rem; color: var(--text-primary); }

/* Form */
.materi-form .form-group { margin-bottom: 20px; }

.materi-form label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-content);
}

.materi-form input, 
.materi-form select, 
.materi-form textarea {
  width: 100%;
  padding: 14px 16px;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  font-size: 1rem;
  font-family: inherit;
  color: var(--text-content);
  transition: all 0.2s;
  box-sizing: border-box;
}

.materi-form select {
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='2.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 16px center;
  padding-right: 40px;
}

.materi-form input:focus, 
.materi-form select:focus, 
.materi-form textarea:focus {
  outline: none;
  border-color: var(--accent-color);
  box-shadow: 0 0 0 3px var(--accent-soft);
  background: var(--glass-bg-solid);
}

.form-actions {
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  margin-top: 10px;
}

/* Table/List */
.table-wrapper { padding: 30px; }

.loading-state, .empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.empty-state span { font-size: 3rem; }

.spinner {
  width: 36px;
  height: 36px;
  border: 3px solid var(--glass-border);
  border-top-color: var(--accent-color);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin { to { transform: rotate(360deg); } }

.materi-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid var(--glass-border);
  gap: 20px;
}

.materi-row:last-child { border-bottom: none; }
.materi-info h4 { margin: 0 0 6px 0; font-size: 1.1rem; color: var(--text-primary); }
.materi-info p { margin: 6px 0 0 0; color: var(--text-secondary); font-size: 0.9rem; }

.kategori-tag {
  display: inline-block;
  background: var(--accent-soft);
  color: var(--accent-color);
  padding: 3px 10px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  border: 1px solid var(--accent-color);
}

.materi-actions { display: flex; gap: 8px; flex-shrink: 0; }
.edit-btn:hover { background: rgba(0, 113, 227, 0.1) !important; color: #0071e3 !important; border-color: #0071e3 !important; }
.delete-btn:hover { background: rgba(211, 47, 47, 0.1) !important; color: #d32f2f !important; border-color: #d32f2f !important; }

@media (max-width: 768px) {
  .dashboard-header { flex-direction: column; gap: 15px; text-align: center; }
  .stats-row { grid-template-columns: 1fr; }
  .materi-row { flex-direction: column; align-items: flex-start; }
  .materi-actions { width: 100%; }
  .materi-actions button { flex: 1; }
}
</style>