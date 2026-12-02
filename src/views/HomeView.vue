<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="hero page-width">
    <div class="hero-copy">
      <p class="eyebrow"><span class="eyebrow-line"></span> TEMPAT CERITA BERMULA</p>
      <h1>Selalu ada<br />buku untuk <em>pulang.</em></h1>
      <p class="hero-description">
        Temukan cerita, gagasan, dan sudut pandang baru dari koleksi bacaan pilihan kami.
        Pilih satu, lalu biarkan halaman berikutnya membawamu pergi.
      </p>
      <RouterLink class="button button-dark" to="/buku">
        Jelajahi koleksi <span aria-hidden="true">↗</span>
      </RouterLink>
      <div class="hero-note">
        <span class="note-rule"></span>
        <span>Kurasi kecil, kemungkinan tanpa batas.</span>
      </div>
    </div>

    <div class="hero-art" aria-label="Ilustrasi tumpukan buku">
      <div class="art-caption">JILID NO. 01<br />EDISI PEMBACA</div>
      <div class="sun-disc"></div>
      <div class="book-stack">
        <div class="book book-one"><span>SEBUAH<br />PERJALANAN</span><i>01</i></div>
        <div class="book book-two"><span>CERITA YANG<br />TINGGAL</span><i>02</i></div>
        <div class="book book-three"><span>RUANG<br />UNTUK TUMBUH</span><i>03</i></div>
      </div>
      <span class="art-sparkle sparkle-one">✳</span>
      <span class="art-sparkle sparkle-two">✳</span>
      <span class="art-vertical">BUKA SATU HALAMAN LAGI</span>
    </div>
  </section>

  <section class="home-bottom page-width">
    <p>HALAMAN PERTAMA DARI BANYAK KEMUNGKINAN</p>
    <span aria-hidden="true">↓</span>
    <RouterLink to="/buku">Lihat semua koleksi</RouterLink>
  </section>
</template>
