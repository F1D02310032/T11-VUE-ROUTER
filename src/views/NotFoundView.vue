<script setup>
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="page-width not-found-page">
    <p class="eyebrow"><span class="eyebrow-line"></span> HALAMAN TIDAK DITEMUKAN</p>
    <h1>Sepertinya kamu<br />tersesat di <em>rak lain.</em></h1>
    <p class="not-found-path">“{{ route.fullPath }}” tidak ada dalam katalog kami.</p>
    <RouterLink class="button button-dark" to="/">Kembali ke beranda <span aria-hidden="true">↗</span></RouterLink>
    <span class="not-found-number" aria-hidden="true">404</span>
  </section>
</template>
