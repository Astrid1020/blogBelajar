<template>
  <div class="admin-blog-container">
    <header class="dashboard-header glass-panel">
      <div>
        <h1>📝 Kelola Blog</h1>
        <p>Tulis dan publikasikan artikel untuk web</p>
      </div>
      <div class="header-actions">
        <router-link to="/admin/dashboard" class="glass-button"> Dashboard Materi</router-link>
        <button @click="logout" class="glass-button logout-btn">Logout</button>
      </div>
    </header>

    <div class="action-bar">
      <h2>Daftar Artikel</h2>
      <button @click="openForm()" class="glass-button primary">➕ Tulis Artikel Baru</button>
    </div>

    <!-- Form Modal -->
    <div v-if="showForm" class="modal-overlay" @click.self="showForm = false">
      <div class="glass-panel modal-content">
        <h3>{{ editingId ? '✏️ Edit Artikel' : '️ Tulis Artikel Baru' }}</h3>
        
        <form @submit.prevent="savePost" class="blog-form">
          <div class="form-group">
            <label>Judul Artikel</label>
            <input v-model="form.title" placeholder="Masukkan judul yang menarik..." required />
          </div>
          
          <div class="form-group">
            <label>Nama Penulis</label>
            <input v-model="form.author" placeholder="Contoh: Astrid Enggar" required />
          </div>

          <div class="form-group">
            <label>Ringkasan (Excerpt)</label>
            <textarea v-model="form.excerpt" rows="2" placeholder="Deskripsi singkat untuk tampilan di daftar blog..." required></textarea>
          </div>

          <div class="form-group">
            <label>Konten Artikel</label>
            <div class="toolbar">
              <button type="button" @click="insertTag('<b>', '</b>')" class="tool-btn"><b>B</b></button>
              <button type="button" @click="insertTag('<i>', '</i>')" class="tool-btn"><i>I</i></button>
              <button type="button" @click="insertTag('<h2>', '</h2>')" class="tool-btn">H2</button>
              <button type="button" @click="insertTag('<ul><li>', '</li></ul>')" class="tool-btn">List</button>
            </div>
            <textarea v-model="form.content" rows="10" placeholder="Tulis konten di sini. Kamu bisa pakai tag HTML sederhana seperti <p>, <b>, <i>, <h2>, <ul>." required></textarea>
            <small class="form-hint">💡 Tip: Tekan Enter 2x untuk membuat paragraf baru. Gunakan tombol di atas untuk format.</small>
          </div>

          <div class="form-actions">
            <button type="button" @click="showForm = false" class="glass-button">Batal</button>
            <button type="submit" class="glass-button primary" :disabled="saving">
              {{ saving ? 'Menyimpan...' : '🚀 Publikasikan' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Daftar Artikel -->
    <div class="glass-panel table-wrapper">
      <div v-if="loading" class="loading-state">
        <div class="spinner"></div>
        <p>Memuat artikel...</p>
      </div>
      <div v-else-if="blogList.length === 0" class="empty-state">
        <span>📭</span>
        <p>Belum ada artikel. Klik "Tulis Artikel Baru" untuk memulai!</p>
      </div>
      <div v-else class="post-list">
        <div v-for="item in blogList" :key="item.id" class="post-row">
          <div class="post-info">
            <h4>{{ item.title }}</h4>
            <span class="post-date">{{ formatDate(item.createdAt) }} • Oleh {{ item.author }}</span>
            <p>{{ item.excerpt }}</p>
          </div>
          <div class="post-actions">
            <button @click="openForm(item)" class="glass-button edit-btn">✏️ Edit</button>
            <button @click="deletePost(item.id)" class="glass-button delete-btn">️ Hapus</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore'
import { signOut } from 'firebase/auth'
import { db, auth } from '../firebase'

const router = useRouter()
const blogList = ref([])
const loading = ref(true)
const showForm = ref(false)
const editingId = ref(null)
const saving = ref(false)
const form = ref({ title: '', author: '', excerpt: '', content: '' })

let unsubscribe = null

onMounted(() => {
  if (!auth.currentUser) { router.push('/admin/login'); return }

  const q = query(collection(db, 'blog'), orderBy('createdAt', 'desc'))
  unsubscribe = onSnapshot(q, (snapshot) => {
    blogList.value = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    loading.value = false
  })
})

onUnmounted(() => { if (unsubscribe) unsubscribe() })

const openForm = (item = null) => {
  if (item) {
    editingId.value = item.id
    form.value = { title: item.title, author: item.author, excerpt: item.excerpt, content: item.content }
  } else {
    editingId.value = null
    form.value = { title: '', author: '', excerpt: '', content: '' }
  }
  showForm.value = true
}

const insertTag = (open, close) => {
  const textarea = document.querySelector('textarea[v-model="form.content"]') // Simplifikasi
  // Cara yang lebih aman untuk Vue:
  form.value.content += open + close
}

const savePost = async () => {
  saving.value = true
  try {
    // Otomatis tambahkan tag <p> jika user hanya menekan enter
    let cleanContent = form.value.content.replace(/\n\n/g, '</p><p>')
    if (!cleanContent.startsWith('<p>')) cleanContent = '<p>' + cleanContent + '</p>'

    const data = { ...form.value, content: cleanContent }

    if (editingId.value) {
      data.updatedAt = new Date()
      await updateDoc(doc(db, 'blog', editingId.value), data)
    } else {
      data.createdAt = new Date()
      await addDoc(collection(db, 'blog'), data)
    }
    showForm.value = false
  } catch (error) {
    alert('Gagal menyimpan: ' + error.message)
  } finally {
    saving.value = false
  }
}

const deletePost = async (id) => {
  if (confirm('Yakin ingin menghapus artikel ini?')) {
    await deleteDoc(doc(db, 'blog', id))
  }
}

const logout = async () => {
  await signOut(auth)
  router.push('/admin/login')
}

const formatDate = (ts) => {
  if (!ts) return ''
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })
}
</script>

<style scoped>
.admin-blog-container { max-width: 1000px; margin: 0 auto; padding: 40px 20px; }

.dashboard-header { display: flex; justify-content: space-between; align-items: center; padding: 30px; margin-bottom: 30px; }
.dashboard-header h1 { margin: 0 0 5px 0; font-size: 1.8rem; color: var(--text-primary); }
.dashboard-header p { margin: 0; color: var(--text-secondary); }
.header-actions { display: flex; gap: 10px; }
.logout-btn:hover { background: rgba(211, 47, 47, 0.1) !important; color: #d32f2f !important; border-color: #d32f2f !important; }

.action-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.action-bar h2 { margin: 0; font-size: 1.4rem; color: var(--text-primary); }

/* Modal & Form */
.modal-overlay { position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.4); backdrop-filter: blur(8px); display: flex; align-items: center; justify-content: center; z-index: 1000; padding: 20px; }
.modal-content { width: 100%; max-width: 700px; padding: 40px; max-height: 90vh; overflow-y: auto; }
.modal-content h3 { margin-top: 0; font-size: 1.4rem; color: var(--text-primary); margin-bottom: 24px; }

.blog-form .form-group { margin-bottom: 20px; }
.blog-form label { display: block; margin-bottom: 8px; font-weight: 600; font-size: 0.9rem; color: var(--text-content); }
.blog-form input, .blog-form textarea {
  width: 100%; padding: 14px 16px; background: var(--glass-bg); border: 1px solid var(--glass-border);
  border-radius: 12px; font-size: 1rem; font-family: inherit; color: var(--text-content);
  transition: all 0.2s; box-sizing: border-box; resize: vertical;
}
.blog-form input:focus, .blog-form textarea:focus { outline: none; border-color: var(--accent-color); box-shadow: 0 0 0 3px var(--accent-soft); background: var(--glass-bg-solid); }

.toolbar { display: flex; gap: 8px; margin-bottom: 8px; }
.tool-btn {
  background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: 8px;
  padding: 6px 12px; cursor: pointer; font-size: 0.9rem; color: var(--text-content); transition: all 0.2s;
}
.tool-btn:hover { background: var(--accent-soft); color: var(--accent-color); border-color: var(--accent-color); }

.form-hint { display: block; margin-top: 6px; font-size: 0.8rem; color: var(--text-muted); }
.form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 10px; }

/* List */
.table-wrapper { padding: 30px; }
.loading-state, .empty-state { text-align: center; padding: 60px 20px; color: var(--text-secondary); display: flex; flex-direction: column; align-items: center; gap: 16px; }
.empty-state span { font-size: 3rem; }
.spinner { width: 36px; height: 36px; border: 3px solid var(--glass-border); border-top-color: var(--accent-color); border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.post-row { display: flex; justify-content: space-between; align-items: center; padding: 20px 0; border-bottom: 1px solid var(--glass-border); gap: 20px; }
.post-row:last-child { border-bottom: none; }
.post-info h4 { margin: 0 0 6px 0; font-size: 1.1rem; color: var(--text-primary); }
.post-info .post-date { font-size: 0.8rem; color: var(--text-muted); display: block; margin-bottom: 6px; }
.post-info p { margin: 0; color: var(--text-secondary); font-size: 0.9rem; }
.post-actions { display: flex; gap: 8px; flex-shrink: 0; }
.edit-btn:hover { color: #0071e3 !important; border-color: #0071e3 !important; }
.delete-btn:hover { color: #d32f2f !important; border-color: #d32f2f !important; }

@media (max-width: 768px) {
  .dashboard-header { flex-direction: column; gap: 15px; text-align: center; }
  .post-row { flex-direction: column; align-items: flex-start; }
  .post-actions { width: 100%; }
  .post-actions button { flex: 1; }
}
</style>