<template>
  <div class="detalle">
    <nav class="topbar">
      <span class="brand">🛒 TiendaVue</span>
      <router-link to="/catalogo" class="volver">← Volver al catálogo</router-link>
    </nav>

    <div class="contenido" v-if="producto">
      <h1>{{ producto.nombre }}</h1>
      <p class="descripcion">{{ producto.descripcion }}</p>
      <p class="precio">${{ producto.precio }}</p>
      <p class="stock">Stock disponible: {{ producto.stock }}</p>
      <button @click="$router.back()" class="btn">← Volver</button>
    </div>

    <div v-else-if="cargando" class="contenido">
      <p>Cargando producto...</p>
    </div>

    <div v-else class="contenido">
      <p>Producto no encontrado.</p>
      <router-link to="/catalogo" class="btn">Volver al catálogo</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const props = defineProps({ id: String })
const route = useRoute()
const producto = ref(null)
const cargando = ref(true)

const token = localStorage.getItem('token')

onMounted(async () => {
  try {
    const res = await axios.get(`http://localhost:8000/api/productos/${props.id || route.params.id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    producto.value = res.data
  } catch (e) {
    producto.value = null
  } finally {
    cargando.value = false
  }
})
</script>

<style scoped>
.detalle { background: #1a1a2e; min-height: 100vh; color: white; }
.topbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; background: #16213e; }
.brand { font-size: 20px; font-weight: bold; }
.volver { color: #aaa; text-decoration: none; }
.volver:hover { color: white; }
.contenido { max-width: 600px; margin: 60px auto; padding: 40px; background: #16213e; border-radius: 12px; }
h1 { margin-bottom: 16px; }
.descripcion { color: #aaa; margin-bottom: 24px; font-size: 16px; }
.precio { color: #4CAF50; font-size: 32px; font-weight: bold; margin-bottom: 12px; }
.stock { color: #2196F3; margin-bottom: 32px; }
.btn { display: inline-block; background: #2196F3; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; border: none; cursor: pointer; font-size: 16px; }
</style>