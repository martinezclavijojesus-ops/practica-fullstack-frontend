<template>
  <div class="admin-layout">
    <aside class="sidebar">
      <h2>⚙️ Admin</h2>
      <p class="usuario">{{ auth.user?.name }}</p>
      <nav>
        <router-link to="/admin">Dashboard</router-link>
        <router-link to="/admin/productos">Productos</router-link>
        <router-link to="/catalogo">Ver Tienda</router-link>
      </nav>
      <button @click="handleLogout" class="btn-logout">Cerrar sesión</button>
    </aside>

    <main class="contenido">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = async () => {
  try {
    await auth.logout()
  } catch (e) {
    auth.token = null
    auth.user = null
    localStorage.removeItem('token')
  }
  router.push('/login')
}
</script>

<style scoped>
.admin-layout { display: flex; min-height: 100vh; background: #1a1a2e; color: white; }
.sidebar { width: 220px; background: #16213e; padding: 32px 20px; display: flex; flex-direction: column; }
.sidebar h2 { margin-bottom: 8px; }
.usuario { color: #aaa; font-size: 14px; margin-bottom: 32px; }
nav { display: flex; flex-direction: column; gap: 12px; flex: 1; }
nav a { color: #aaa; text-decoration: none; padding: 10px; border-radius: 6px; }
nav a:hover, nav a.router-link-active { background: #0f3460; color: white; }
.btn-logout { background: #e74c3c; color: white; border: none; padding: 10px; border-radius: 6px; cursor: pointer; margin-top: 16px; }
.contenido { flex: 1; padding: 40px; }
</style>