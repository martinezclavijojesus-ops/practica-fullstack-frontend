<template>
  <div>
    <NavBar />
    <div class="container">
      <h1>Bienvenido, {{ auth.user?.name }}</h1>
      <p class="subtitle">Gestiona tu catálogo de productos</p>
      <ProductosList />
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import NavBar from '../components/NavBar.vue'
import ProductosList from '../components/ProductosList.vue'

const auth = useAuthStore()
</script>

<style scoped>
.container { max-width: 900px; margin: 0 auto; padding: 20px; }
h1 { color: white; }
.subtitle { color: #aaa; margin-bottom: 20px; }
</style>