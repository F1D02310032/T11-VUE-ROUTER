<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { bukuAwal } from '../data/buku.js'

const route = useRoute()
const buku = computed(() => {
  const id = Number(route.params.id)
  return Number.isInteger(id) ? bukuAwal.find((item) => item.id === id) : undefined
})
</script>

<template>
  <section class="page-width detail-page">
    <RouterLink class="back-link" to="/buku"><span aria-hidden="true">←</span> Kembali ke daftar</RouterLink>

    <div v-if="buku" class="detail-layout">
      <div class="detail-cover" :class="`cover-${(buku.id % 4) + 1}`">
        <span class="cover-number">{{ String(buku.id).padStart(2, '0') }}</span>
        <span class="cover-title">{{ buku.judul }}</span>
        <span class="cover-author">{{ buku.penulis }}</span>
        <span class="cover-ornament" aria-hidden="true">✳</span>
      </div>
      <div class="detail-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span> CATATAN BACAAN {{ String(buku.id).padStart(2, '0') }}</p>
        <h1>{{ buku.judul }}<span class="brand-period">.</span></h1>
        <p class="detail-intro">Satu judul dari koleksi Ruang Baca yang bisa menjadi awal perjalanan ceritamu berikutnya.</p>
        <dl class="book-facts">
          <div><dt>Penulis</dt><dd>{{ buku.penulis }}</dd></div>
          <div><dt>Tahun terbit</dt><dd>{{ buku.tahun }}</dd></div>
          <div><dt>Genre</dt><dd>{{ buku.genre }}</dd></div>
          <div><dt>ID koleksi</dt><dd>{{ buku.id }}</dd></div>
        </dl>
        <RouterLink class="text-link" to="/buku">Jelajahi judul lainnya <span aria-hidden="true">↗</span></RouterLink>
      </div>
    </div>

    <div v-else class="not-found-panel">
      <p class="eyebrow"><span class="eyebrow-line"></span> KOLEKSI TIDAK DITEMUKAN</p>
      <h1>Hmm, buku ini<br /><em>belum ada.</em></h1>
      <p>Tidak ada buku dengan ID “{{ route.params.id }}” di koleksi kami.</p>
      <RouterLink class="button button-dark" to="/buku">Kembali ke daftar buku <span aria-hidden="true">↗</span></RouterLink>
    </div>
  </section>
</template>
