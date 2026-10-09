<template>
  <div class="login-container">
    <div class="glass-panel login-card">
      <div class="login-header">
        <span class="lock-icon">🔐</span>
        <h2>Admin Login</h2>
        <p>Masuk untuk mengelola konten materi</p>
      </div>

      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label>Email</label>
          <input 
            type="email" 
            v-model="email" 
            placeholder="admin@guru.com" 
            required 
          />
        </div>
        <div class="form-group">
          <label>Password</label>
          <input 
            type="password" 
            v-model="password" 
            placeholder="Masukkan password" 
            required 
          />
        </div>

        <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        <p v-if="loading" class="loading-msg">Sedang masuk...</p>

        <button type="submit" class="glass-button primary submit-btn" :disabled="loading">
          {{ loading ? 'Memproses...' : 'Masuk' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

const router = useRouter()
const email = ref('')
const password = ref('')
const errorMsg = ref('')
const loading = ref(false)

const handleLogin = async () => {
  loading.value = true
  errorMsg.value = ''

  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    // Jika berhasil, redirect ke dashboard
    router.push('/admin/dashboard')
  } catch (error) {
    // Tambahkan console.log ini untuk melihat detail error di browser
    console.error("Detail Error Firebase:", error.code, error.message)
    
    if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
      errorMsg.value = '❌ Email belum terdaftar atau password salah!'
    } else if (error.code === 'auth/invalid-email') {
      errorMsg.value = '❌ Format email tidak valid!'
    } else if (error.code === 'auth/too-many-requests') {
      errorMsg.value = '❌ Terlalu banyak percobaan. Coba lagi nanti.'
    } else {
      errorMsg.value = '❌ Error: ' + error.message
    }
  }
}
</script>

<style scoped>
.login-container {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.login-card {
  width: 100%;
  max-width: 420px;
  padding: 50px 40px;
  text-align: center;
}
.login-header {
  margin-bottom: 30px;
}
.lock-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 10px;
}
.login-header h2 {
  margin: 0 0 8px 0;
  font-size: 1.8rem;
  color: var(--text-primary);
}
.login-header p {
  color: var(--text-secondary);
  margin: 0;
}
.login-form {
  text-align: left;
}
.form-group {
  margin-bottom: 20px;
}
.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  color: var(--text-primary);
}
.form-group input {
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
.form-group input:focus {
  outline: none;
  background: rgba(255, 255, 255, 0.8);
  border-color: var(--accent-color);
  box-shadow: 0 0 0 4px rgba(0, 113, 227, 0.15);
}
.error-msg {
  color: #d32f2f;
  background: rgba(211, 47, 47, 0.1);
  padding: 10px;
  border-radius: 10px;
  text-align: center;
  font-size: 0.9rem;
}
.loading-msg {
  color: var(--accent-color);
  text-align: center;
  font-size: 0.9rem;
}
.submit-btn {
  width: 100%;
  padding: 16px;
  font-size: 1.05rem;
  margin-top: 10px;
}
.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>