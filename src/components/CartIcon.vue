<template>
  <router-link to="/carrito" class="cart-link">
    <span class="cart-icon">🛒
      <span v-if="carrito.totalItems > 0" class="badge">
        {{ carrito.totalItems }}
      </span>
    </span>
  </router-link>
</template>

<script setup>
import { useCarritoStore } from '../stores/carrito'

const carrito = useCarritoStore()

carrito.$subscribe((mutation, state) => {
  localStorage.setItem('carrito', JSON.stringify(state.items))
})
</script>

<style scoped>
.cart-link { text-decoration: none; }
.cart-icon { position: relative; font-size: 24px; cursor: pointer; }
.badge { position: absolute; top: -8px; right: -8px; background: #e74c3c; color: white; border-radius: 50%; width: 20px; height: 20px; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: bold; }
</style>