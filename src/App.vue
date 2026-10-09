<template>
  <div id="app" :class="{ 'dark-mode': isDarkMode }">
    
    <!-- Navbar dengan Efek Scroll -->
    <nav class="navbar" :class="{ 'scrolled': isScrolled }">
      <div class="nav-content">
        <div class="nav-left">
          <router-link to="/" class="logo">
            <span class="logo-icon">AE</span>
            <span class="logo-text">Yuk, Belajar!</span>
          </router-link>
          
          <ul class="menu">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/about">Tentang</router-link></li>
            <li><router-link to="/materi">Materi</router-link></li>
            <li><router-link to="/kontak">Kontak</router-link></li>
          </ul>
        </div>

        <div class="nav-right">
          <!-- Tombol Search -->
          <button @click="openSearch" class="search-trigger" title="Cari (Ctrl+K)">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>

          <!-- Tombol Dark Mode -->
          <button @click="toggleDarkMode" class="theme-toggle" :title="isDarkMode ? 'Light Mode' : 'Dark Mode'">
            <span class="theme-icon">{{ isDarkMode ? '☀️' : '🌙' }}</span>
          </button>
          
          <router-link to="/materi" class="glass-button primary nav-cta">Mulai Belajar</router-link>
        </div>
      </div>
    </nav>

    <!-- Search Modal Overlay (Spotlight Style) -->
    <Transition name="fade">
      <div v-if="isSearchOpen" class="search-overlay" @click.self="closeSearch" @keydown.escape="closeSearch">
        <div class="search-modal glass-panel">
          <div class="search-header">
            <svg class="search-icon-large" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input 
              ref="searchInput"
              v-model="searchQuery" 
              type="text" 
              placeholder="Cari materi, tutorial, atau topik..." 
              class="search-input"
            />
            <button @click="closeSearch" class="close-btn">Esc</button>
          </div>
          
          <div class="search-body">
            <p class="search-hint">Tekan <span class="kbd">↑</span> <span class="kbd">↓</span> untuk navigasi, <span class="kbd">↵</span> untuk membuka</p>
            
            <!-- Contoh Hasil Pencarian (Bisa dikembangkan nanti dengan data asli) -->
            <div class="search-results">
              <div class="result-category">Topik Populer</div>
              <div class="result-item">
                <span class="result-icon">💻</span>
                <div class="result-info">
                  <span class="result-title">Pemrograman Dasar</span>
                  <span class="result-desc">Belajar logika dan algoritma</span>
                </div>
              </div>
              <div class="result-item">
                <span class="result-icon"></span>
                <div class="result-info">
                  <span class="result-title">Vue.js untuk Pemula</span>
                  <span class="result-desc">Framework JavaScript progresif</span>
                </div>
              </div>
              <div class="result-item">
                <span class="result-icon">🔥</span>
                <div class="result-info">
                  <span class="result-title">Firebase & Firestore</span>
                  <span class="result-desc">Database real-time dari Google</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Main Content -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- Footer -->
    <footer class="footer">
      <div class="footer-content">
        <p class="love-text">
          Dibuat dengan <span class="heart">❤️</span> oleh <strong>Astrid Enggar</strong>
        </p>
        <p class="copyright">© {{ new Date().getFullYear() }} Hak Cipta Dilindungi.</p>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'

const isDarkMode = ref(false)
const isScrolled = ref(false)
const isSearchOpen = ref(false)
const searchQuery = ref('')
const searchInput = ref(null)

// Toggle Dark Mode
const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  localStorage.setItem('darkMode', isDarkMode.value)
}

// Handle Scroll
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

// Search Functions
const openSearch = () => {
  isSearchOpen.value = true
  // Auto-focus input setelah modal muncul
  nextTick(() => {
    searchInput.value?.focus()
  })
}

const closeSearch = () => {
  isSearchOpen.value = false
  searchQuery.value = ''
}

// Keyboard Shortcuts (Ctrl+K / Cmd+K dan Esc)
const handleKeydown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    isSearchOpen.value ? closeSearch() : openSearch()
  }
}

onMounted(() => {
  const savedMode = localStorage.getItem('darkMode')
  if (savedMode !== null) {
    isDarkMode.value = savedMode === 'true'
  } else {
    isDarkMode.value = window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('keydown', handleKeydown)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
})

watch(isDarkMode, (newValue) => {
  document.documentElement.classList.toggle('dark-mode', newValue)
}, { immediate: true })
</script>

<style scoped>
/* NAVBAR */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  background: var(--nav-bg);
  backdrop-filter: var(--nav-blur);
  -webkit-backdrop-filter: var(--nav-blur);
  border-bottom: 1px solid var(--nav-border);
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.navbar.scrolled {
  background: var(--nav-bg-scrolled);
  backdrop-filter: var(--nav-blur-scrolled);
  -webkit-backdrop-filter: var(--nav-blur-scrolled);
  box-shadow: 0 4px 24px rgba(255, 127, 50, 0.15);
  border-bottom-color: var(--accent-color);
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 48px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--text-primary);
  transition: all 0.3s ease;
}

.logo:hover { transform: scale(1.05); }
.logo-icon { font-size: 1.5rem; }
.logo-text { letter-spacing: -0.02em; }

.menu {
  display: flex;
  list-style: none;
  gap: 8px;
}

.menu a {
  color: var(--text-content);
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  position: relative;
}

.menu a:hover {
  color: var(--accent-color);
  background: var(--accent-soft);
}

.menu a.router-link-active {
  color: var(--accent-color);
  font-weight: 600;
}

.menu a.router-link-active::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 50%;
  transform: translateX(-50%);
  width: 20px;
  height: 3px;
  background: var(--accent-color);
  border-radius: 99px;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

/* SEARCH TRIGGER */
.search-trigger {
  background: transparent;
  border: 1px solid var(--glass-border-subtle);
  border-radius: 10px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--text-content);
  transition: all 0.3s ease;
}

.search-trigger:hover {
  background: var(--accent-soft);
  border-color: var(--accent-color);
  color: var(--accent-color);
  transform: scale(1.05);
}

/* THEME TOGGLE */
.theme-toggle {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border-subtle);
  border-radius: 50%;
  width: 42px;
  height: 42px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  color: var(--text-content);
}

.theme-toggle:hover {
  background: var(--accent-soft);
  border-color: var(--accent-color);
  transform: rotate(15deg) scale(1.1);
}

.nav-cta {
  padding: 10px 24px !important;
  font-size: 0.9rem !important;
}

/* SEARCH MODAL (SPOTLIGHT STYLE) */
.search-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 1000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding-top: 15vh;
}

.search-modal {
  width: 90%;
  max-width: 600px;
  background: var(--glass-bg-solid);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  border: 1px solid var(--glass-border);
}

.search-header {
  display: flex;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid var(--glass-border-subtle);
  gap: 16px;
}

.search-icon-large {
  color: var(--accent-color);
  flex-shrink: 0;
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  font-size: 1.2rem;
  color: var(--text-content);
  font-family: inherit;
}

.search-input:focus {
  outline: none;
  box-shadow: none;
  background: transparent;
}

.search-input::placeholder {
  color: var(--text-muted);
}

.close-btn {
  background: var(--accent-soft);
  color: var(--text-secondary);
  border: 1px solid var(--glass-border-subtle);
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: var(--accent-color);
  color: white;
}

.search-body {
  padding: 20px 24px;
  max-height: 60vh;
  overflow-y: auto;
}

.search-hint {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.kbd {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border-subtle);
  padding: 2px 6px;
  border-radius: 6px;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-content);
}

.result-category {
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 12px;
}

.result-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 4px;
}

.result-item:hover {
  background: var(--accent-soft);
}

.result-icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--glass-bg);
  border-radius: 10px;
  border: 1px solid var(--glass-border-subtle);
}

.result-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.result-title {
  font-weight: 600;
  color: var(--text-content);
  font-size: 0.95rem;
}

.result-desc {
  font-size: 0.85rem;
  color: var(--text-secondary);
}

/* TRANSITIONS */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* MAIN CONTENT & FOOTER */
.main-content {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
}

.footer {
  margin-top: auto;
  padding: 40px 24px;
  text-align: center;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border-top: 1px solid var(--nav-border);
}

.footer-content { max-width: 1200px; margin: 0 auto; }
.love-text { font-size: 1rem; color: var(--text-content); margin-bottom: 8px; }
.love-text strong { color: var(--accent-color); font-weight: 700; }
.heart { display: inline-block; color: #FF4757; animation: heartbeat 1.5s ease-in-out infinite; }

@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.15); }
}

.copyright { font-size: 0.85rem; color: var(--text-secondary); opacity: 0.8; }

/* RESPONSIVE */
@media (max-width: 768px) {
  .nav-left { flex-direction: column; gap: 16px; width: 100%; }
  .nav-content { flex-direction: column; gap: 16px; padding: 12px 16px; }
  .menu { width: 100%; justify-content: center; flex-wrap: wrap; font-size: 0.85rem; }
  .nav-right { width: 100%; justify-content: center; }
  .search-overlay { padding-top: 10vh; }
}
</style>