}<template>
  <nav class="navbar">
    <span class="brand">🛒 Catálogo</span>
    <div class="user-info">
      <span>{{ auth.user?.name }}</span>
      <button @click="handleLogout">Cerrar sesión</button>
    </div>
  </nav>
</template>

<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()

const handleLogout = async () => {
  try {
    await auth.logout()
    router.push('/login')
  } catch (e) {
    auth.token = null
    auth.user = null
    localStorage.removeItem('token')
    router.push('/login')
  }
}
</script>

<style scoped>
.navbar { display: flex; justify-content: space-between; align-items: center; background: #16213e; padding: 16px 32px; }
.brand { color: white; font-size: 20px; font-weight: bold; }
.user-info { display: flex; align-items: center; gap: 16px; }
.user-info span { color: #aaa; }
button { padding: 8px 16px; background: #e74c3c; color: white; border: none; border-radius: 6px; cursor: pointer; }
</style>