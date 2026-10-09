<template>
  <nav class="navbar">
    <div class="logo">Pak/Bu [Nama Kamu]</div>
    <ul class="menu">
      <li><router-link to="/">Beranda</router-link></li>
      <li><router-link to="/about">Tentang Saya</router-link></li>
      <li><router-link to="/materi">Materi Ajar</router-link></li>
      <li><router-link to="/kontak">Kontak</router-link></li>
    </ul>
  </nav>
</template>

<script setup>
// Tidak perlu logic khusus untuk navbar statis
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #42b883; /* Warna khas Vue, bisa diganti */
  color: white;
}
.menu {
  list-style: none;
  display: flex;
  gap: 20px;
}
.menu a {
  text-decoration: none;
  color: white;
  font-weight: bold;
}
.menu a.router-link-active {
  text-decoration: underline;
}
</style>