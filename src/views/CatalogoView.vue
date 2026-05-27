<template>
  <div class="catalogo">
    <nav class="topbar">
      <span class="brand">🛒 TiendaVue</span>
      <div class="links">
        <router-link to="/">Home</router-link>
        <router-link to="/admin">Admin</router-link>
      </div>
    </nav>

    <div class="contenido">
      <h1>Catálogo de Productos</h1>
      <input v-model="busqueda" placeholder="Buscar producto..." class="buscador" />

      <div class="cards">
        <div v-for="producto in productosFiltrados" :key="producto.id" class="card">
          <h3>{{ producto.nombre }}</h3>
          <p>{{ producto.descripcion }}</p>
          <p class="precio">${{ producto.precio }}</p>
          <p class="stock">Stock: {{ producto.stock }}</p>
          <router-link :to="`/catalogo/${producto.id}`" class="btn-sm">Ver detalle</router-link>
        </div>
      </div>

      <p v-if="productosFiltrados.length === 0" class="vacio">No se encontraron productos.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getProductos } from '../services/productoService'

const productos = ref([])
const busqueda = ref('')

const productosFiltrados = computed(() =>
  productos.value.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
)

onMounted(async () => {
  const res = await getProductos()
  productos.value = res.data
})
</script>

<style scoped>
.catalogo { background: #1a1a2e; min-height: 100vh; color: white; }
.topbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; background: #16213e; }
.brand { font-size: 20px; font-weight: bold; }
.links a { color: #aaa; margin-left: 20px; text-decoration: none; }
.links a:hover { color: white; }
.contenido { padding: 40px 32px; }
h1 { margin-bottom: 24px; }
.buscador { width: 100%; padding: 12px; border-radius: 8px; border: 1px solid #444; background: #0f3460; color: white; margin-bottom: 24px; font-size: 16px; box-sizing: border-box; }
.cards { display: flex; gap: 20px; flex-wrap: wrap; }
.card { background: #16213e; padding: 20px; border-radius: 12px; width: 250px; }
.card h3 { margin-bottom: 8px; }
.card p { color: #aaa; font-size: 14px; }
.precio { color: #4CAF50; font-size: 18px; font-weight: bold; }
.stock { color: #2196F3; }
.btn-sm { display: inline-block; margin-top: 12px; background: #2196F3; color: white; padding: 8px 16px; border-radius: 6px; text-decoration: none; font-size: 14px; }
.vacio { color: #aaa; text-align: center; margin-top: 40px; }
</style>