import { createRouter, createWebHistory } from 'vue-router'

// 1. Import semua halaman (Views)
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import MateriView from '../views/MateriView.vue'
import KontakView from '../views/KontakView.vue'

// 2. Import halaman Admin (INI YANG TADI HILANG)
import AdminLogin from '../views/AdminLogin.vue'
import AdminDashboard from '../views/AdminDashboard.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    // Route Utama
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/materi', name: 'materi', component: MateriView },
    { path: '/kontak', name: 'kontak', component: KontakView },
    
    // Route Admin (PASTIKAN BAGIAN INI ADA)
    { path: '/admin/login', name: 'admin-login', component: AdminLogin },
    { path: '/admin/dashboard', name: 'admin-dashboard', component: AdminDashboard },
  ],
})

export default router