<template>
  <div class="dashboard-container">
    <!-- Header Dashboard -->
    <header class="dashboard-header glass-panel">
      <div>
        <h1>📊 Dashboard Admin</h1>
        <p>Kelola materi ajar untuk web profilmu</p>
      </div>
      <div class="header-actions">
        <router-link to="/materi" class="glass-button">👁️ Lihat Web</router-link>
        <button @click="logout" class="glass-button logout-btn">🚪 Logout</button>
      </div>
    </header>

    <!-- Stats Cards -->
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
          <p>Kategori</p>
        </div>
      </div>
    </div>

    <!-- Tombol Tambah Materi -->
    <div class="action-bar">
      <h2>Daftar Materi</h2>
      <button @click="openForm()" class="glass-button primary">
        ➕ Tambah Materi Baru
      </button>
    </div>

    <!-- Form Tambah/Edit Materi (Modal) -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="glass-panel modal-content">
        <h3>{{ editingId ? '✏️ Edit Materi' : '➕ Tambah Materi Baru' }}</h3>
        <form @submit.prevent="saveMateri" class="materi-form">
          <div class="form-group">
            <label>Judul Materi</label>
            <input v-model="form.judul" placeholder="Contoh: Bab 1 - Pengenalan Algoritma" required />
          </div>
          <div class="form-group">
            <label>Kategori</label>
            <input v-model="form.kategori" placeholder="Contoh: Pemrograman Dasar" required />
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

// State
const materiList = ref([])
const loading = ref(true)
const showForm = ref(false)
const editingId = ref(null)
const saving = ref(false)
const form = ref({ judul: '', kategori: '', deskripsi: '', linkDownload: '' })

// Listener real-time dari Firestore
let unsubscribe = null

onMounted(() => {
  // Cek apakah user sudah login
  const user = auth.currentUser
  if (!user) {
    router.push('/admin/login')
    return
  }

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
  // Unsubscribe saat komponen di-destroy
  if (unsubscribe) {
    unsubscribe()
  }
})

// Hitung jumlah kategori unik
const kategoriCount = computed(() => {
  const unik = new Set(materiList.value.map(m => m.kategori))
  return unik.size
})

// Buka form (tambah baru atau edit)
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

// Simpan materi (tambah atau update)
const saveMateri = async () => {
  saving.value = true
  
  try {
    if (editingId.value) {
      // Update dokumen yang ada
      await updateDoc(doc(db, 'materi', editingId.value), {
        ...form.value,
        updatedAt: new Date()
      })
    } else {
      // Tambah dokumen baru
      await addDoc(collection(db, 'materi'), {
        ...form.value,
        createdAt: new Date()
      })
    }
    showForm.value = false
  } catch (error) {
    console.error('Error saving materi:', error)
    alert('Gagal menyimpan materi: ' + error.message)
  } finally {
    saving.value = false
  }
}

// Hapus materi
const deleteMateri = async (id) => {
  if (confirm('Yakin ingin menghapus materi ini?')) {
    try {
      await deleteDoc(doc(db, 'materi', id))
    } catch (error) {
      console.error('Error deleting materi:', error)
      alert('Gagal menghapus materi: ' + error.message)
    }
  }
}

// Logout
const logout = async () => {
  try {
    await signOut(auth)
    router.push('/admin/login')
  } catch (error) {
    console.error('Error logging out:', error)
  }
}
</script>

<style scoped>
.dashboard-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 40px 20px;
}

/* Header */
.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px;
  margin-bottom: 30px;
}
.dashboard-header h1 { margin: 0 0 5px 0; font-size: 1.8rem; }
.dashboard-header p { margin: 0; color: var(--text-secondary); }
.header-actions { display: flex; gap: 10px; }
.logout-btn:hover { background: rgba(211, 47, 47, 0.15) !important; color: #d32f2f !important; }

/* Stats */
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

/* Action Bar */
.action-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.action-bar h2 { margin: 0; font-size: 1.4rem; }

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0, 0, 0, 0.3);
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
.modal-content h3 { margin-top: 0; font-size: 1.4rem; }

/* Form */
.materi-form .form-group { margin-bottom: 20px; }
.materi-form label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  font-size: 0.9rem;
}
.materi-form input, .materi-form textarea {
  width: 100%;
  padding: 14px 16px;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 14px;
  font-size: 1rem;
  font-family: inherit;
  color: var(--text-primary);
  box-sizing: border-box;
  transition: all 0.2s;
}
.materi-form input:focus, .materi-form textarea:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.8);
  border-color: var(--accent-color);
  box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.15);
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
}
.empty-state span { font-size: 3rem; display: block; margin-bottom: 10px; }

.materi-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  gap: 20px;
}
.materi-row:last-child { border-bottom: none; }
.materi-info h4 { margin: 0 0 6px 0; font-size: 1.1rem; }
.materi-info p { margin: 6px 0 0 0; color: var(--text-secondary); font-size: 0.9rem; }
.kategori-tag {
  display: inline-block;
  background: rgba(0, 113, 227, 0.1);
  color: var(--accent-color);
  padding: 3px 10px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
}
.materi-actions { display: flex; gap: 8px; flex-shrink: 0; }
.edit-btn:hover { background: rgba(0, 113, 227, 0.1) !important; }
.delete-btn:hover { background: rgba(211, 47, 47, 0.1) !important; color: #d32f2f !important; }

@media (max-width: 768px) {
  .dashboard-header { flex-direction: column; gap: 15px; text-align: center; }
  .stats-row { grid-template-columns: 1fr; }
  .materi-row { flex-direction: column; align-items: flex-start; }
  .materi-actions { width: 100%; }
  .materi-actions button { flex: 1; }
}
</style>