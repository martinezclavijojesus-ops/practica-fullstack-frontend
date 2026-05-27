<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2>Crear Cuenta</h2>
      <p v-if="error" class="error">{{ error }}</p>
      <input v-model="form.name" type="text" placeholder="Nombre completo" />
      <input v-model="form.email" type="email" placeholder="Correo electrónico" />
      <input v-model="form.password" type="password" placeholder="Contraseña" />
      <input v-model="form.password_confirmation" type="password" placeholder="Confirmar contraseña" />
      <button @click="handleRegister" :disabled="cargando">
        {{ cargando ? 'Registrando...' : 'Registrarse' }}
      </button>
      <p>¿Ya tienes cuenta? <a @click="$router.push('/login')">Inicia sesión</a></p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()

const form = ref({ name: '', email: '', password: '', password_confirmation: '' })
const error = ref('')
const cargando = ref(false)

const handleRegister = async () => {
  try {
    cargando.value = true
    error.value = ''
    await auth.register(form.value)
    router.push('/dashboard')
  } catch (e) {
    error.value = 'Error al registrar. Verifica los datos.'
  } finally {
    cargando.value = false
  }
}
</script>

<style scoped>
.auth-container { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #1a1a2e; }
.auth-card { background: #16213e; padding: 40px; border-radius: 12px; width: 100%; max-width: 400px; }
h2 { color: white; text-align: center; margin-bottom: 24px; }
input { display: block; width: 100%; padding: 12px; margin: 10px 0; border-radius: 6px; border: 1px solid #444; background: #0f3460; color: white; box-sizing: border-box; }
button { width: 100%; padding: 12px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer; margin-top: 10px; font-size: 16px; }
button:disabled { background: #888; }
.error { color: #ff6b6b; text-align: center; }
p { color: #aaa; text-align: center; margin-top: 16px; }
a { color: #4CAF50; cursor: pointer; }
</style>