<template>
  <div class="carrito-page">
    <nav class="topbar">
      <span class="brand">🛒 TiendaVue</span>
      <router-link to="/catalogo" class="volver">← Seguir comprando</router-link>
    </nav>

    <div class="contenido">
      <h1>Mi Carrito</h1>

      <div v-if="carrito.items.length === 0" class="vacio">
        <p>Tu carrito está vacío</p>
        <router-link to="/catalogo" class="btn">Ver Catálogo</router-link>
      </div>

      <div v-else>
        <table>
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
              <th>Eliminar</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in carrito.items" :key="item.id">
              <td>{{ item.nombre }}</td>
              <td>${{ item.precio }}</td>
              <td>
                <div class="cantidad-control">
                  <button @click="carrito.cambiarCantidad(item.id, item.cantidad - 1)">-</button>
                  <span>{{ item.cantidad }}</span>
                  <button @click="carrito.cambiarCantidad(item.id, item.cantidad + 1)">+</button>
                </div>
              </td>
              <td>${{ (item.precio * item.cantidad).toFixed(2) }}</td>
              <td>
                <button @click="carrito.quitar(item.id)" class="btn-delete">×</button>
              </td>
            </tr>
          </tbody>
        </table>

        <div class="resumen">
          <p class="total">Total: <span>${{ carrito.totalPrecio.toFixed(2) }}</span></p>
          <div class="botones">
            <button @click="vaciar" class="btn-vaciar">Vaciar carrito</button>
            <button @click="finalizar" class="btn-comprar">Finalizar compra</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCarritoStore } from '../stores/carrito'
import { useRouter } from 'vue-router'

const carrito = useCarritoStore()
const router = useRouter()

const vaciar = () => {
  if (confirm('¿Vaciar el carrito?')) {
    carrito.vaciar()
    localStorage.removeItem('carrito')
  }
}

const finalizar = () => {
  alert('¡Compra finalizada! Gracias por tu pedido.')
  carrito.vaciar()
  localStorage.removeItem('carrito')
  router.push('/')
}
</script>

<style scoped>
.carrito-page { background: #1a1a2e; min-height: 100vh; color: white; }
.topbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; background: #16213e; }
.brand { font-size: 20px; font-weight: bold; }
.volver { color: #aaa; text-decoration: none; }
.volver:hover { color: white; }
.contenido { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
h1 { margin-bottom: 24px; }
.vacio { text-align: center; padding: 60px; color: #aaa; }
.vacio p { font-size: 20px; margin-bottom: 24px; }
table { width: 100%; border-collapse: collapse; margin-bottom: 32px; }
th { background: #0f3460; color: white; padding: 12px; text-align: left; }
td { padding: 12px; border-bottom: 1px solid #333; color: #ddd; }
.cantidad-control { display: flex; align-items: center; gap: 12px; }
.cantidad-control button { width: 30px; height: 30px; border: none; border-radius: 4px; background: #2196F3; color: white; cursor: pointer; font-size: 18px; }
.cantidad-control span { font-size: 16px; min-width: 20px; text-align: center; }
.btn-delete { background: #e74c3c; color: white; border: none; border-radius: 4px; padding: 6px 12px; cursor: pointer; font-size: 18px; }
.resumen { background: #16213e; padding: 24px; border-radius: 12px; }
.total { font-size: 24px; margin-bottom: 16px; }
.total span { color: #4CAF50; font-weight: bold; }
.botones { display: flex; gap: 16px; }
.btn-vaciar { padding: 12px 24px; background: #888; color: white; border: none; border-radius: 8px; cursor: pointer; }
.btn-comprar { padding: 12px 24px; background: #4CAF50; color: white; border: none; border-radius: 8px; cursor: pointer; font-size: 16px; }
.btn { display: inline-block; background: #2196F3; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; }
</style>