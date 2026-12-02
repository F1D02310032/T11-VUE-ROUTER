<script setup>
import { bukuAwal } from '../data/buku.js'
</script>

<template>
  <section class="page-width listing-page">
    <div class="page-heading">
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> ARSIP BACAAN</p>
        <h1>Daftar <em>buku.</em></h1>
      </div>
      <p class="heading-aside">Cerita-cerita yang layak<br />menemani waktu luangmu.</p>
    </div>

    <div class="collection-meta">
      <span>KOLEKSI PILIHAN</span>
      <span>{{ String(bukuAwal.length).padStart(2, '0') }} JUDUL</span>
    </div>

    <div class="book-grid">
      <RouterLink
        v-for="(buku, index) in bukuAwal"
        :key="buku.id"
        class="book-card"
        :to="{ name: 'detail-buku', params: { id: buku.id } }"
      >
        <div class="book-cover" :class="`cover-${(index % 4) + 1}`">
          <span class="cover-number">{{ String(buku.id).padStart(2, '0') }}</span>
          <span class="cover-title">{{ buku.judul }}</span>
          <span class="cover-author">{{ buku.penulis }}</span>
          <span class="cover-ornament" aria-hidden="true">✳</span>
        </div>
        <div class="card-caption">
          <div>
            <h2>{{ buku.judul }}</h2>
            <p>{{ buku.penulis }}</p>
          </div>
          <span class="card-arrow" aria-hidden="true">↗</span>
        </div>
      </RouterLink>
    </div>
  </section>
</template>
