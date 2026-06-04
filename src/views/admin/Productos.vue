<template>
  <div>
    <h1>Gestión de Productos</h1>

    <div class="rol-badge">
      Tu rol: <span>{{ auth.user?.rol }}</span>
    </div>

    <div class="form" v-can="'crear'">
      <h2>{{ editando ? 'Editar Producto' : 'Nuevo Producto' }}</h2>
      <input v-model="form.nombre" placeholder="Nombre" />
      <input v-model="form.descripcion" placeholder="Descripción" />
      <input v-model="form.precio" placeholder="Precio" type="number" />
      <input v-model="form.stock" placeholder="Stock" type="number" />

      <select v-model="form.categoria_id">
        <option value="">Sin categoría</option>
        <option v-for="cat in categorias" :key="cat.id" :value="cat.id">
          {{ cat.nombre }}
        </option>
      </select>

      <div v-if="preview" class="preview">
        <img :src="preview" alt="Preview" />
      </div>
      <input type="file" accept="image/*" @change="onImageChange" class="file-input" />

      <div class="form-botones">
        <button @click="guardar" :disabled="cargando">
          {{ cargando ? 'Guardando...' : editando ? 'Actualizar' : 'Crear' }}
        </button>
        <button v-if="editando" @click="cancelar" class="btn-cancel">Cancelar</button>
      </div>
    </div>

    <p v-if="mensaje" class="mensaje">{{ mensaje }}</p>
    <p v-if="error" class="error">{{ error }}</p>

    <table>
      <thead>
        <tr>
          <th>Imagen</th>
          <th>ID</th>
          <th>Nombre</th>
          <th>Categoría</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="producto in productos" :key="producto.id">
          <td>
            <img
              :src="producto.imagen_url || '/img/placeholder.png'"
              :alt="producto.nombre"
              class="tabla-img"
              @error="e => e.target.src = '/img/placeholder.png'"
            />
          </td>
          <td>{{ producto.id }}</td>
          <td>{{ producto.nombre }}</td>
          <td>{{ producto.categoria?.nombre || 'Sin categoría' }}</td>
          <td>${{ producto.precio }}</td>
          <td>{{ producto.stock }}</td>
          <td>
            <button v-can="'editar'" @click="editar(producto)">Editar</button>
            <button v-can="'eliminar'" @click="eliminar(producto.id)" class="btn-delete">Eliminar</button>
            <router-link :to="`/catalogo/${producto.id}`" class="btn-ver">Ver</router-link>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Paginación -->
    <div class="paginacion" v-if="meta.last_page > 1">
      <button @click="cambiarPagina(1)" :disabled="meta.current_page === 1">«</button>
      <button @click="cambiarPagina(meta.current_page - 1)" :disabled="meta.current_page === 1">‹</button>
      <span class="info">Página {{ meta.current_page }} de {{ meta.last_page }} ({{ meta.total }} productos)</span>
      <button @click="cambiarPagina(meta.current_page + 1)" :disabled="meta.current_page === meta.last_page">›</button>
      <button @click="cambiarPagina(meta.last_page)" :disabled="meta.current_page === meta.last_page">»</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { deleteProducto } from '../../services/productoService'
import { useAuthStore } from '../../stores/auth'
import axios from 'axios'

const auth = useAuthStore()
const productos = ref([])
const categorias = ref([])
const mensaje = ref('')
const error = ref('')
const editando = ref(false)
const cargando = ref(false)
const imagen = ref(null)
const preview = ref(null)
const paginaActual = ref(1)
const meta = ref({ current_page: 1, last_page: 1, total: 0 })
const form = ref({ id: null, nombre: '', descripcion: '', precio: '', stock: '', categoria_id: '' })

const token = localStorage.getItem('token')

const cargar = async (pagina = 1) => {
  const res = await axios.get(`http://localhost:8000/api/productos`, {
    params: { page: pagina, por_pagina: 15 },
    headers: { Authorization: `Bearer ${token}` }
  })
  productos.value = res.data.data
  meta.value = res.data.meta
  paginaActual.value = pagina
}

const cambiarPagina = (pagina) => {
  cargar(pagina)
}

const cargarCategorias = async () => {
  const res = await axios.get('http://localhost:8000/api/categorias')
  categorias.value = res.data.data
}

const onImageChange = (e) => {
  const file = e.target.files[0]
  if (!file) return
  imagen.value = file
  preview.value = URL.createObjectURL(file)
}

const guardar = async () => {
  try {
    cargando.value = true
    error.value = ''
    const fd = new FormData()
    fd.append('nombre', form.value.nombre)
    fd.append('descripcion', form.value.descripcion || '')
    fd.append('precio', form.value.precio)
    fd.append('stock', form.value.stock)
    if (form.value.categoria_id) fd.append('categoria_id', form.value.categoria_id)
    if (imagen.value) fd.append('imagen', imagen.value)

    if (editando.value) {
      await axios.post(`http://localhost:8000/api/productos/${form.value.id}?_method=PUT`, fd, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` }
      })
      mensaje.value = 'Producto actualizado'
    } else {
      await axios.post('http://localhost:8000/api/productos', fd, {
        headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` }
      })
      mensaje.value = 'Producto creado'
    }

    setTimeout(() => mensaje.value = '', 3000)
    cancelar()
    cargar(paginaActual.value)
  } catch (e) {
    if (e.response?.status === 422) {
      error.value = Object.values(e.response.data.errors).flat().join(' | ')
    } else {
      error.value = 'Error al guardar el producto'
    }
    setTimeout(() => error.value = '', 5000)
  } finally {
    cargando.value = false
  }
}

const editar = (p) => {
  form.value = { ...p, categoria_id: p.categoria_id || '' }
  editando.value = true
  preview.value = p.imagen_url || null
}

const cancelar = () => {
  form.value = { id: null, nombre: '', descripcion: '', precio: '', stock: '', categoria_id: '' }
  editando.value = false
  imagen.value = null
  preview.value = null
}

const eliminar = async (id) => {
  if (confirm('¿Eliminar este producto?')) {
    await deleteProducto(id)
    mensaje.value = 'Producto eliminado'
    setTimeout(() => mensaje.value = '', 3000)
    cargar(paginaActual.value)
  }
}

onMounted(async () => {
  await Promise.all([cargar(), cargarCategorias()])
})
</script>

<style scoped>
h1 { color: white; margin-bottom: 8px; }
.rol-badge { color: #aaa; margin-bottom: 24px; }
.rol-badge span { background: #4CAF50; color: white; padding: 4px 12px; border-radius: 12px; font-size: 14px; }
.form { background: #0f3460; padding: 20px; border-radius: 12px; margin-bottom: 24px; }
.form h2 { color: white; margin-bottom: 16px; }
.form input, .form select { display: block; width: 100%; padding: 10px; margin: 8px 0; border-radius: 6px; border: 1px solid #444; background: #16213e; color: white; box-sizing: border-box; }
.file-input { background: #16213e; color: #aaa; }
.preview img { width: 200px; border-radius: 8px; margin: 8px 0; }
.form-botones { display: flex; gap: 8px; margin-top: 12px; }
.form-botones button { padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer; }
.btn-cancel { background: #888 !important; }
.mensaje { color: #4CAF50; margin-bottom: 16px; }
.error { color: #e74c3c; margin-bottom: 16px; }
table { width: 100%; border-collapse: collapse; }
th { background: #0f3460; color: white; padding: 12px; text-align: left; }
td { padding: 12px; border-bottom: 1px solid #333; color: #ddd; }
.tabla-img { width: 60px; height: 60px; object-fit: cover; border-radius: 6px; }
button { padding: 6px 12px; border: none; border-radius: 4px; cursor: pointer; background: #2196F3; color: white; margin-right: 4px; }
.btn-delete { background: #e74c3c; }
.btn-ver { background: #4CAF50; color: white; padding: 6px 12px; border-radius: 4px; text-decoration: none; font-size: 14px; }
.paginacion { display: flex; align-items: center; gap: 8px; justify-content: center; margin-top: 32px; }
.paginacion button { padding: 8px 14px; background: #16213e; color: white; border: 1px solid #444; border-radius: 6px; cursor: pointer; font-size: 16px; }
.paginacion button:disabled { opacity: 0.4; cursor: not-allowed; }
.paginacion button:hover:not(:disabled) { background: #4CAF50; }
.info { color: #aaa; padding: 0 16px; font-size: 14px; }
</style>