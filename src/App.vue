<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { identitasMahasiswa } from './data/identitas.js'
</script>

<template>
  <div class="site-shell">
    <header class="site-header">
      <RouterLink class="brand" to="/" aria-label="Ruang Baca, beranda">
        <span class="brand-mark" aria-hidden="true">rb</span>
        <span class="brand-copy">
          <span>ruang baca<span class="brand-period">.</span></span>
          <span class="brand-identity">{{ identitasMahasiswa.nama }} · {{ identitasMahasiswa.nim }}</span>
        </span>
      </RouterLink>

      <nav class="main-nav" aria-label="Navigasi utama">
        <RouterLink to="/" class="nav-link" active-class="nav-link-active" exact-active-class="nav-link-active">
          Beranda
        </RouterLink>
        <RouterLink to="/buku" class="nav-link" active-class="nav-link-active">
          Daftar buku
        </RouterLink>
        <RouterLink to="/tentang" class="nav-link" active-class="nav-link-active">
          Tentang
        </RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>

    <footer class="site-footer">
      <span>{{ identitasMahasiswa.nama }} · {{ identitasMahasiswa.nim }}</span>
      <span>© 2026 Ruang Baca</span>
    </footer>
  </div>
</template>
