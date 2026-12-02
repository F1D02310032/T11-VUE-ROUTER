<script setup>
import { computed } from 'vue'
import { bukuAwal } from '../data/buku.js'
import { identitasMahasiswa } from '../data/identitas.js'

const jumlahBuku = computed(() => bukuAwal.length)
</script>

<template>
  <section class="page-width about-page">
    <div class="about-heading">
      <p class="eyebrow"><span class="eyebrow-line"></span> TENTANG RUANG BACA</p>
      <h1>Dibuat dari rasa<br />ingin <em>tahu.</em></h1>
      <p class="about-intro">
        Ruang Baca adalah katalog sederhana untuk merayakan buku dan cerita yang
        membuat kita melihat dunia dengan cara berbeda.
      </p>
    </div>
    <div class="about-card">
      <div class="about-card-top">
        <span>IDENTITAS PEMBUAT</span>
        <span class="about-stamp">T11 · 2026</span>
      </div>
      <div class="identity-row"><span>Nama</span><strong>{{ identitasMahasiswa.nama }}</strong></div>
      <div class="identity-row"><span>NIM</span><strong>{{ identitasMahasiswa.nim }}</strong></div>
      <div class="identity-row"><span>Tema data</span><strong>Koleksi buku</strong></div>
      <div class="about-count">
        <strong>{{ jumlahBuku }}</strong>
        <span>judul dalam<br />koleksi saat ini</span>
      </div>
    </div>
  </section>
</template>
