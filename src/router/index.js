import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import MateriView from '../views/MateriView.vue'
import KontakView from '../views/KontakView.vue'
import BlogView from '../views/BlogView.vue'
import BlogPostView from '../views/BlogPostView.vue'
import AdminLogin from '../views/AdminLogin.vue'
import AdminDashboard from '../views/AdminDashboard.vue'
import AdminBlog from '../views/AdminBlog.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/about', name: 'about', component: AboutView },
    { path: '/materi', name: 'materi', component: MateriView },
    { path: '/kontak', name: 'kontak', component: KontakView },
    
    // Rute Blog Publik
    { path: '/blog', name: 'blog', component: BlogView },
    { path: '/blog/:id', name: 'blog-post', component: BlogPostView },
    
    // Rute Admin
    { path: '/admin/login', name: 'admin-login', component: AdminLogin },
    { path: '/admin/dashboard', name: 'admin-dashboard', component: AdminDashboard },
    { path: '/admin/blog', name: 'admin-blog', component: AdminBlog },
  ],
})

export default router