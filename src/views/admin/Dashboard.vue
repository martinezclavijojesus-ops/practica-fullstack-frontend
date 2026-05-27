<template>
  <div>
    <h1>Panel de Administración</h1>
    <p class="subtitle">Bienvenido, {{ auth.user?.name }}</p>

    <div class="cards">
      <div class="card">
        <h3>Total Productos</h3>
        <p class="numero">{{ totalProductos }}</p>
      </div>
      <div class="card">
        <h3>Stock Total</h3>
        <p class="numero">{{ stockTotal }}</p>
      </div>
      <div class="card">
        <h3>Valor Inventario</h3>
        <p class="numero">${{ valorTotal }}</p>
      </div>
    </div>

    <div class="acciones">
      <router-link to="/admin/productos" class="btn">Gestionar Productos</router-link>
      <router-link to="/catalogo" class="btn btn-secondary">Ver Tienda</router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { getProductos } from '../../services/productoService'

const auth = useAuthStore()
const totalProductos = ref(0)
const stockTotal = ref(0)
const valorTotal = ref(0)

onMounted(async () => {
  const res = await getProductos()
  const productos = res.data
  totalProductos.value = productos.length
  stockTotal.value = productos.reduce((a, p) => a + p.stock, 0)
  valorTotal.value = productos.reduce((a, p) => a + (p.precio * p.stock), 0).toFixed(2)
})
</script>

<style scoped>
h1 { color: white; margin-bottom: 8px; }
.subtitle { color: #aaa; margin-bottom: 32px; }
.cards { display: flex; gap: 20px; margin-bottom: 32px; flex-wrap: wrap; }
.card { background: #16213e; padding: 24px; border-radius: 12px; min-width: 180px; }
.card h3 { color: #aaa; font-size: 14px; margin-bottom: 8px; }
.numero { color: #4CAF50; font-size: 32px; font-weight: bold; }
.acciones { display: flex; gap: 16px; }
.btn { background: #4CAF50; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; }
.btn-secondary { background: #2196F3; }
</style>