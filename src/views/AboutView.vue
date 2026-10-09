<template>
  <div class="about-container">
    <h1 class="page-title">Tentang Saya</h1>
    
    <!-- Bagian Intro / Bio -->
    <section class="glass-panel intro-section">
      <img src="https://ui-avatars.com/api/?name=Guru+Hebat&background=0071e3&color=fff&size=200" alt="Foto Profil" class="about-pic" />
      <div class="bio-text">
        <h2>Halo, Saya [Nama Kamu] 👋</h2>
        <p>
          Saya adalah seorang pendidik yang berdedikasi di bidang <strong>[Mata Pelajaran]</strong>. 
          Dengan pengalaman lebih dari [X] tahun, saya percaya bahwa setiap siswa memiliki potensi unik 
          yang bisa dikembangkan melalui metode pembelajaran yang interaktif, modern, dan menyenangkan.
        </p>
        <p class="motto">
          <em>"Mendidik bukan hanya mengisi wadah, tetapi menyalakan api semangat belajar."</em>
        </p>
      </div>
    </section>

    <!-- Grid untuk Pendidikan & Pengalaman -->
    <div class="grid-2-col">
      <!-- Pendidikan -->
      <section class="glass-panel info-section">
        <h3>🎓 Pendidikan</h3>
        <ul class="info-list">
          <li v-for="edu in education" :key="edu.id">
            <strong>{{ edu.gelar }}</strong>
            <span class="sub-text">{{ edu.institusi }} • {{ edu.tahun }}</span>
          </li>
        </ul>
      </section>

      <!-- Pengalaman -->
      <section class="glass-panel info-section">
        <h3>💼 Pengalaman</h3>
        <ul class="info-list">
          <li v-for="exp in experience" :key="exp.id">
            <strong>{{ exp.jabatan }}</strong>
            <span class="sub-text">{{ exp.sekolah }} • {{ exp.tahun }}</span>
            <p class="desc">{{ exp.deskripsi }}</p>
          </li>
        </ul>
      </section>
    </div>

    <!-- Keahlian -->
    <section class="glass-panel info-section">
      <h3>🛠️ Keahlian & Materi</h3>
      <div class="skills-grid">
        <span v-for="skill in skills" :key="skill" class="skill-badge">
          {{ skill }}
        </span>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const education = ref([
  { id: 1, gelar: 'S1 Pendidikan [Jurusan]', institusi: 'Universitas [Nama]', tahun: '2015 - 2019' },
  { id: 2, gelar: 'Sertifikat Pendidik Profesional', institusi: 'Kementerian Pendidikan', tahun: '2020' },
]);

const experience = ref([
  { 
    id: 1, 
    jabatan: 'Guru [Mapel]', 
    sekolah: 'SMA Negeri 1 [Kota]', 
    tahun: '2020 - Sekarang',
    deskripsi: 'Mengajar kelas 10-12, mengembangkan kurikulum merdeka, dan membina ekstrakurikuler IT.'
  }
]);

const skills = ref([
  'Vue.js', 'Pemrograman Dasar', 'Desain Instruksional', 
  'Kurikulum Merdeka', 'Public Speaking', 'Canva for Education'
]);
</script>

<style scoped>
.about-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 60px 20px;
}
.page-title {
  text-align: center;
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 40px;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #1d1d1f 0%, #434344 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.intro-section {
  display: flex;
  gap: 40px;
  align-items: center;
  padding: 40px;
  margin-bottom: 30px;
}
.about-pic {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.bio-text h2 { margin-top: 0; font-size: 1.8rem; }
.bio-text p { line-height: 1.7; color: var(--text-secondary); font-size: 1.05rem; }
.motto { 
  margin-top: 20px; 
  padding-left: 16px; 
  border-left: 3px solid var(--accent-color); 
  color: var(--text-primary); 
}

.grid-2-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 30px;
}

.info-section {
  padding: 30px;
}
.info-section h3 {
  margin-top: 0;
  font-size: 1.3rem;
  margin-bottom: 20px;
}
.info-list {
  list-style: none;
  padding: 0;
  margin: 0;
}
.info-list li {
  padding: 16px 0;
  border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}
.info-list li:last-child { border-bottom: none; }
.info-list strong { display: block; font-size: 1.05rem; color: var(--text-primary); }
.sub-text { font-size: 0.9rem; color: var(--accent-color); font-weight: 500; }
.desc { margin-top: 8px; color: var(--text-secondary); font-size: 0.95rem; line-height: 1.5; }

.skills-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.skill-badge {
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.8);
  color: var(--text-primary);
  padding: 10px 20px;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 500;
  backdrop-filter: blur(5px);
  transition: all 0.2s ease;
}
.skill-badge:hover {
  background: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

@media (max-width: 768px) {
  .intro-section { flex-direction: column; text-align: center; padding: 30px 20px; }
  .motto { border-left: none; border-top: 3px solid var(--accent-color); padding-left: 0; padding-top: 16px; }
  .grid-2-col { grid-template-columns: 1fr; }
}
</style>