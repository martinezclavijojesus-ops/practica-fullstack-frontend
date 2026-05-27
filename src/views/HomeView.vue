<template>
  <div class="home">
    <nav class="topbar">
      <span class="brand">🛒 TiendaVue</span>
      <div class="links">
        <router-link to="/catalogo">Catálogo</router-link>
        <router-link to="/login">Login</router-link>
        <router-link to="/admin">Admin</router-link>
      </div>
    </nav>

    <div class="hero">
      <h1>Bienvenido a TiendaVue</h1>
      <p>Encuentra los mejores productos al mejor precio</p>
      <router-link to="/catalogo" class="btn">Ver Catálogo</router-link>
    </div>

    <div class="ultimos">
      <h2>Últimos Productos</h2>
      <div class="cards">
        <div v-for="producto in ultimos" :key="producto.id" class="card">
          <h3>{{ producto.nombre }}</h3>
          <p>{{ producto.descripcion }}</p>
          <p class="precio">${{ producto.precio }}</p>
          <router-link :to="`/catalogo/${producto.id}`" class="btn-sm">Ver detalle</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProductos } from '../services/productoService'

const ultimos = ref([])

onMounted(async () => {
  const res = await getProductos()
  ultimos.value = res.data.slice(0, 3)
})
</script>

<style scoped>
.home { background: #1a1a2e; min-height: 100vh; color: white; }
.topbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; background: #16213e; }
.brand { font-size: 20px; font-weight: bold; }
.links a { color: #aaa; margin-left: 20px; text-decoration: none; }
.links a:hover { color: white; }
.hero { text-align: center; padding: 80px 20px; }
.hero h1 { font-size: 48px; margin-bottom: 16px; }
.hero p { color: #aaa; font-size: 20px; margin-bottom: 32px; }
.btn { background: #4CAF50; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; }
.ultimos { padding: 40px 32px; }
.ultimos h2 { margin-bottom: 24px; }
.cards { display: flex; gap: 20px; flex-wrap: wrap; }
.card { background: #16213e; padding: 20px; border-radius: 12px; width: 250px; }
.card h3 { margin-bottom: 8px; }
.card p { color: #aaa; font-size: 14px; }
.precio { color: #4CAF50; font-size: 18px; font-weight: bold; }
.btn-sm { display: inline-block; margin-top: 12px; background: #2196F3; color: white; padding: 8px 16px; border-radius: 6px; text-decoration: none; font-size: 14px; }
</style>