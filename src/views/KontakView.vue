<template>
  <div class="contact-container">
    <div class="contact-header">
      <h1 class="page-title">Hubungi Saya</h1>
      <p class="subtitle">
        Punya pertanyaan tentang materi, tugas, atau ingin berdiskusi? 
        Saya siap membantu.
      </p>
    </div>

    <div class="contact-wrapper">
      <!-- Info Kontak -->
      <div class="glass-panel contact-info">
        <h3>Informasi Kontak</h3>
        <div class="info-item">
          <span class="icon">📧</span>
          <div>
            <strong>Email</strong>
            <p>nama.guru@sekolah.sch.id</p>
          </div>
        </div>
        <div class="info-item">
          <span class="icon">📱</span>
          <div>
            <strong>WhatsApp</strong>
            <p>+62 812-3456-7890 <span class="badge">Jam Konsultasi: 15-17 WIB</span></p>
          </div>
        </div>
        <div class="info-item">
          <span class="icon"></span>
          <div>
            <strong>Ruang Guru</strong>
            <p>[Nama Sekolah], Jl. Pendidikan No. 1</p>
          </div>
        </div>

        <div class="social-links">
          <a href="#" class="glass-button">LinkedIn</a>
          <a href="#" class="glass-button">YouTube</a>
        </div>
      </div>

      <!-- Form Kontak -->
      <div class="glass-panel contact-form-wrapper">
        <h3>Kirim Pesan</h3>
        <form @submit.prevent="handleSubmit" class="contact-form">
          <div class="form-group">
            <label for="name">Nama Lengkap</label>
            <input type="text" id="name" v-model="form.name" placeholder="Contoh: Budi Santoso" required />
          </div>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" v-model="form.email" placeholder="budi@contoh.com" required />
          </div>

          <div class="form-group">
            <label for="subject">Subjek</label>
            <select id="subject" v-model="form.subject" required>
              <option value="" disabled>Pilih Subjek</option>
              <option value="Materi">Pertanyaan Materi</option>
              <option value="Tugas">Info Tugas/Ulangan</option>
              <option value="Konsultasi">Konsultasi Belajar</option>
            </select>
          </div>

          <div class="form-group">
            <label for="message">Pesan</label>
            <textarea id="message" v-model="form.message" rows="4" placeholder="Tulis pesanmu di sini..." required></textarea>
          </div>

          <button type="submit" class="glass-button primary submit-btn" :disabled="isSubmitting">
            {{ isSubmitting ? 'Mengirim...' : 'Kirim Pesan' }}
          </button>

          <p v-if="successMessage" class="success-msg">{{ successMessage }}</p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';

const form = reactive({ name: '', email: '', subject: '', message: '' });
const isSubmitting = ref(false);
const successMessage = ref('');

const handleSubmit = async () => {
  isSubmitting.value = true;
  successMessage.value = '';
  
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  isSubmitting.value = false;
  successMessage.value = '✅ Pesan berhasil dikirim! Saya akan segera membalas.';
  form.name = ''; form.email = ''; form.subject = ''; form.message = '';
  
  setTimeout(() => { successMessage.value = ''; }, 5000);
};
</script>

<style scoped>
/* HAPUS SEMUA BACKGROUND BIRU/PINK - GANTI DENGAN TEMA ORANGE */
.contact-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 60px 20px;
  /* Background mengikuti tema global (putih + glow orange / hitam + glow orange) */
  background: transparent;
}

.contact-header {
  text-align: center;
  margin-bottom: 50px;
}

.page-title {
  font-size: 3.5rem;
  font-weight: 900;
  color: var(--text-primary); /* ORANGE */
  margin-bottom: 16px;
  letter-spacing: -0.02em;
}

.subtitle {
  font-size: 1.15rem;
  color: var(--text-content); /* HITAM (light) / PUTIH (dark) */
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 30px;
  align-items: start;
}

.contact-info, .contact-form-wrapper {
  padding: 40px;
  /* Glass panel sudah didefinisikan di App.vue, tidak perlu background di sini */
}

.contact-info h3, .contact-form-wrapper h3 {
  margin-top: 0;
  font-size: 1.5rem;
  margin-bottom: 30px;
  color: var(--text-primary); /* ORANGE */
  font-weight: 700;
}

.info-item {
  display: flex;
  gap: 16px;
  margin-bottom: 28px;
  align-items: flex-start;
}

.icon { 
  font-size: 1.5rem; 
  background: var(--accent-soft);
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  border: 1px solid var(--accent-color);
  flex-shrink: 0;
}

.info-item strong { 
  display: block; 
  color: var(--text-content); /* HITAM/PUTIH */
  margin-bottom: 4px; 
  font-weight: 600;
}

.info-item p { 
  margin: 0; 
  color: var(--text-secondary); 
  font-size: 0.95rem; 
}

.badge {
  display: inline-block;
  background: var(--accent-soft);
  color: var(--accent-color);
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: 6px;
  margin-left: 6px;
  font-weight: 600;
  border: 1px solid var(--accent-color);
}

.social-links {
  margin-top: 40px;
  display: flex;
  gap: 12px;
}

/* Form Styling */
.form-group { margin-bottom: 24px; }

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-content); /* HITAM/PUTIH */
}

.form-group input, 
.form-group select, 
.form-group textarea {
  width: 100%;
  padding: 14px 16px;
  background: var(--glass-bg);
  border: 1px solid var(--accent-color);
  border-radius: 14px;
  font-size: 1rem;
  font-family: inherit;
  color: var(--text-content); /* HITAM/PUTIH */
  transition: all 0.2s ease;
  box-sizing: border-box;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: var(--text-secondary);
  opacity: 0.6;
}

.form-group input:focus, 
.form-group select:focus, 
.form-group textarea:focus {
  outline: none;
  border-color: var(--accent-hover);
  box-shadow: 0 0 0 3px var(--accent-soft);
}

.submit-btn {
  width: 100%;
  padding: 16px;
  font-size: 1.05rem;
  margin-top: 10px;
}

.success-msg {
  margin-top: 20px;
  color: var(--accent-color);
  background: var(--accent-soft);
  padding: 14px;
  border-radius: 14px;
  text-align: center;
  font-weight: 500;
  border: 1px solid var(--accent-color);
}

/* Responsive */
@media (max-width: 768px) {
  .contact-wrapper { 
    grid-template-columns: 1fr; 
  }
  .page-title { 
    font-size: 2.5rem; 
  }
  .contact-info, .contact-form-wrapper {
    padding: 24px;
  }
}
</style>