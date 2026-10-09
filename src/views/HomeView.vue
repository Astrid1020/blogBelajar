<template>
  <div class="home">
    <!-- Hero Section 2 Kolom -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">Web Guru Astrid</h1>
        <p class="hero-subtitle">
          Belajar coding dan teknologi dengan tutorial yang mudah dipahami. 
          <em>Mostly</em> pakai Vue.js dan Firebase.
        </p>
        <div class="hero-buttons">
          <router-link to="/materi" class="glass-button primary">Mulai Belajar</router-link>
          <router-link to="/kontak" class="glass-button">Hubungi Saya</router-link>
        </div>
      </div>
      
      <div class="hero-illustration">
        <div class="illustration-container">
          <img src="https://ui-avatars.com/api/?name=Astrid+Enggar&background=FF7F32&color=fff&size=300&bold=true" alt="Ilustrasi Guru" class="main-character" />
          
          <!-- Floating Tech Icons -->
          <div class="tech-icon icon-vue">
            <span></span>
          </div>
          <div class="tech-icon icon-js">
            <span>JS</span>
          </div>
          <div class="tech-icon icon-py">
            <span>🐍</span>
          </div>
          <div class="tech-icon icon-db">
            <span>🔥</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Section Kategori -->
    <section class="kategori-section">
      <h2 class="kategori-label">KATEGORI</h2>
      <h3 class="kategori-title">Mau belajar apa hari ini?</h3>
      <p class="kategori-subtitle">Temukan tutorial berdasarkan minatmu.</p>

      <div class="kategori-grid">
        <router-link to="/materi" class="glass-panel kategori-card">
          <span class="kategori-icon">💻</span>
          <h4>Pemrograman Dasar</h4>
          <p>Belajar logika dan algoritma dari nol</p>
        </router-link>

        <router-link to="/materi" class="glass-panel kategori-card">
          <span class="kategori-icon">🌐</span>
          <h4>Web Development</h4>
          <p>HTML, CSS, JavaScript, dan Vue.js</p>
        </router-link>

        <router-link to="/materi" class="glass-panel kategori-card">
          <span class="kategori-icon">🗄️</span>
          <h4>Database & Firebase</h4>
          <p>Kelola data dengan Firestore</p>
        </router-link>

        <router-link to="/materi" class="glass-panel kategori-card">
          <span class="kategori-icon">🎨</span>
          <h4>UI/UX Design</h4>
          <p>Desain antarmuka yang menarik</p>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.home {
  max-width: 1200px;
  margin: 0 auto;
  padding: 60px 20px;
}

/* HERO SECTION */
.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
  margin-bottom: 100px;
  min-height: 500px;
}

.hero-content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.hero-title {
  font-size: 4rem;
  font-weight: 900;
  color: var(--text-primary);
  line-height: 1.1;
  letter-spacing: -0.02em;
}

.hero-subtitle {
  font-size: 1.25rem;
  color: var(--text-content);
  line-height: 1.6;
  max-width: 500px;
}

.hero-subtitle em {
  color: var(--accent-color);
  font-style: italic;
}

.hero-buttons {
  display: flex;
  gap: 16px;
  margin-top: 16px;
}

.hero-buttons .glass-button {
  padding: 14px 32px;
  font-size: 1rem;
}

/* HERO ILLUSTRATION */
.hero-illustration {
  display: flex;
  justify-content: center;
  align-items: center;
}

.illustration-container {
  position: relative;
  width: 400px;
  height: 400px;
}

.main-character {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 4px solid var(--accent-color);
  box-shadow: 0 20px 60px var(--accent-glow);
  object-fit: cover;
}

/* Floating Tech Icons */
.tech-icon {
  position: absolute;
  width: 60px;
  height: 60px;
  background: var(--glass-bg);
  backdrop-filter: blur(20px);
  border: 2px solid var(--accent-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-content);
  box-shadow: 0 8px 24px var(--accent-glow);
  animation: float 3s ease-in-out infinite;
}

.icon-vue {
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.icon-js {
  top: 20%;
  right: 5%;
  background: #F7DF1E;
  color: #000;
  border-color: #F7DF1E;
  animation-delay: 0.5s;
}

.icon-py {
  bottom: 20%;
  left: 0%;
  animation-delay: 1s;
}

.icon-db {
  bottom: 10%;
  right: 10%;
  animation-delay: 1.5s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-15px); }
}

/* KATEGORI SECTION */
.kategori-section {
  margin-top: 80px;
}

.kategori-label {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--accent-color);
  letter-spacing: 0.1em;
  margin-bottom: 16px;
  text-transform: uppercase;
}

.kategori-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--text-content);
  margin-bottom: 16px;
}

.kategori-subtitle {
  font-size: 1.1rem;
  color: var(--text-secondary);
  margin-bottom: 48px;
}

.kategori-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
}

.kategori-card {
  padding: 32px 24px;
  text-decoration: none;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.kategori-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px var(--accent-glow);
}

.kategori-icon {
  font-size: 2.5rem;
}

.kategori-card h4 {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
}

.kategori-card p {
  color: var(--text-content);
  font-size: 0.95rem;
  line-height: 1.5;
  margin: 0;
}

/* RESPONSIVE */
@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    gap: 40px;
    text-align: center;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    margin: 0 auto;
  }
  
  .hero-buttons {
    justify-content: center;
  }
  
  .illustration-container {
    width: 300px;
    height: 300px;
  }
  
  .kategori-title {
    font-size: 2rem;
  }
}
</style>