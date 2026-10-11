<template>
  <div id="app">
    
    <!-- Navbar Clean & Elegant -->
    <nav class="navbar" :class="{ 'scrolled': isScrolled }">
      <div class="nav-content">
        <div class="nav-left">
          <router-link to="/" class="logo">
            <span class="logo-icon">📚</span>
            <span class="logo-text">Yuk, Belajar</span>
          </router-link>
          
          <ul class="menu">
            <li><router-link to="/">Home</router-link></li>
            <li><router-link to="/about">Tentang</router-link></li>
            
            <!-- Dropdown Menu Materi (Menggunakan <a> tag untuk menghindari bug Vue Router) -->
            <li class="dropdown">
              <router-link to="/materi" class="dropdown-trigger">
                Materi
                <svg class="dropdown-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
              </router-link>
              <ul class="dropdown-menu">
                <li>
                  <a href="#" :class="{ 'dropdown-active': route.query.kategori === 'Dasar-Dasar PPLG' }" @click.prevent="goToMateri('Dasar-Dasar PPLG')">
                    Dasar-Dasar PPLG
                  </a>
                </li>
                <li>
                  <a href="#" :class="{ 'dropdown-active': route.query.kategori === 'PBTGM' }" @click.prevent="goToMateri('PBTGM')">
                    PBTGM
                  </a>
                </li>
                <li>
                  <a href="#" :class="{ 'dropdown-active': route.query.kategori === 'KIK' }" @click.prevent="goToMateri('KIK')">
                    KIK
                  </a>
                </li>
                <li class="divider"></li>
                <li>
                  <a href="#" :class="{ 'dropdown-active': !route.query.kategori && route.path === '/materi' }" @click.prevent="goToMateri(null)">
                    Lihat Semua Materi
                  </a>
                </li>
              </ul>
            </li>
            <li><router-link to="/blog">Blog</router-link></li>
            <li><router-link to="/kontak">Kontak</router-link></li>
          </ul>
        </div>
      </div>
    </nav>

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
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const isScrolled = ref(false)

// Fungsi untuk navigasi materi tanpa reload halaman
const goToMateri = (kategori) => {
  if (kategori) {
    router.push({ path: '/materi', query: { kategori } })
  } else {
    router.push('/materi')
  }
}

// Handle Scroll untuk Navbar
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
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
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.06);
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
  width: 100%;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.3rem;
  font-weight: 800;
  color: var(--text-primary);
  transition: all 0.3s ease;
  flex-shrink: 0;
}

.logo:hover {
  transform: scale(1.05);
}

.logo-icon {
  font-size: 1.5rem;
}

.logo-text {
  letter-spacing: -0.02em;
}

.menu {
  display: flex;
  list-style: none;
  gap: 8px;
  align-items: center;
}

/* Style untuk Menu Utama (Home, Tentang, Kontak) */
.menu > li > a, 
.menu > li > .router-link-active {
  color: var(--text-content);
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
}

.menu > li > a:hover,
.menu > li > .router-link-active {
  color: var(--accent-color);
  background: var(--accent-soft);
}

.menu > li > .router-link-active::after {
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

/* DROPDOWN MENU */
.dropdown {
  position: relative;
}

.dropdown-trigger {
  color: var(--text-content);
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 500;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  text-decoration: none;
  cursor: pointer;
}

.dropdown-trigger:hover,
.dropdown-trigger.router-link-active {
  color: var(--accent-color);
  background: var(--accent-soft);
}

.dropdown-icon {
  transition: transform 0.3s ease;
  margin-top: 2px;
}

.dropdown:hover .dropdown-icon {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  transform: translateX(-50%) translateY(10px);
  background: var(--glass-bg-solid);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid var(--glass-border);
  border-radius: 12px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
  list-style: none;
  padding: 8px;
  min-width: 220px;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  z-index: 200;
}

.dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(0);
}

/* Style untuk link di dalam dropdown */
.dropdown-menu li a {
  display: block;
  width: 100%;
  padding: 10px 16px;
  border-radius: 8px;
  font-size: 0.9rem;
  color: var(--text-content);
  transition: all 0.2s ease;
  text-decoration: none;
  font-weight: 500;
}

.dropdown-menu li a:hover {
  background: var(--accent-soft);
  color: var(--accent-color);
  padding-left: 20px;
}

/* INI KUNCINYA: Class khusus untuk item yang sedang aktif */
.dropdown-menu li a.dropdown-active {
  color: var(--accent-color) !important;
  font-weight: 600 !important;
  background: var(--accent-soft) !important;
  padding-left: 20px !important;
}

.dropdown-menu .divider {
  height: 1px;
  background: var(--glass-border);
  margin: 6px 0;
}

/* MAIN CONTENT */
.main-content {
  flex: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px;
}

/* FOOTER */
.footer {
  margin-top: auto;
  padding: 40px 24px;
  text-align: center;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border-top: 1px solid var(--nav-border);
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
}

.love-text {
  font-size: 1rem;
  color: var(--text-content);
  margin-bottom: 8px;
}

.love-text strong {
  color: var(--accent-color);
  font-weight: 700;
}

.heart {
  display: inline-block;
  color: #FF4757;
  animation: heartbeat 1.5s ease-in-out infinite;
}

@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.15); }
}

.copyright {
  font-size: 0.85rem;
  color: var(--text-secondary);
  opacity: 0.8;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .nav-left {
    flex-direction: column;
    gap: 16px;
  }
  
  .nav-content {
    padding: 12px 16px;
  }
  
  .menu {
    width: 100%;
    justify-content: center;
    flex-wrap: wrap;
    font-size: 0.85rem;
  }
  
  .menu > li > a {
    padding: 6px 12px;
  }
  
  .dropdown-menu {
    position: static;
    transform: none;
    opacity: 1;
    visibility: visible;
    box-shadow: none;
    border: 1px solid var(--glass-border);
    margin-top: 8px;
    display: none;
  }
  
  .dropdown.open .dropdown-menu {
    display: block;
  }
}
</style>