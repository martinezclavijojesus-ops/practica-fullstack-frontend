<template>
  <div class="container">
    <h1>Catálogo de Productos</h1>

    <!-- Formulario -->
    <div class="form">
      <h2>{{ editando ? 'Editar Producto' : 'Nuevo Producto' }}</h2>
      <input v-model="form.nombre" placeholder="Nombre" />
      <input v-model="form.descripcion" placeholder="Descripción" />
      <input v-model="form.precio" placeholder="Precio" type="number" />
      <input v-model="form.stock" placeholder="Stock" type="number" />
      <button @click="guardar">{{ editando ? 'Actualizar' : 'Crear' }}</button>
      <button v-if="editando" @click="cancelar">Cancelar</button>
    </div>

    <!-- Mensaje -->
    <p v-if="mensaje" class="mensaje">{{ mensaje }}</p>

    <!-- Tabla -->
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="producto in productos" :key="producto.id">
          <td>{{ producto.id }}</td>
          <td>{{ producto.nombre }}</td>
          <td>{{ producto.descripcion }}</td>
          <td>${{ producto.precio }}</td>
          <td>{{ producto.stock }}</td>
          <td>
            <button @click="editar(producto)">Editar</button>
            <button @click="eliminar(producto.id)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProductos, createProducto, updateProducto, deleteProducto } from '../services/productoService'

const productos = ref([])
const mensaje = ref('')
const editando = ref(false)
const form = ref({ id: null, nombre: '', descripcion: '', precio: '', stock: '' })

const cargarProductos = async () => {
  try {
    const res = await getProductos()
    productos.value = res.data
  } catch (e) {
    mensaje.value = 'Error al cargar productos'
  }
}

const guardar = async () => {
  try {
    if (editando.value) {
      await updateProducto(form.value.id, form.value)
      mensaje.value = 'Producto actualizado correctamente'
    } else {
      await createProducto(form.value)
      mensaje.value = 'Producto creado correctamente'
    }
    cancelar()
    cargarProductos()
  } catch (e) {
    mensaje.value = 'Error al guardar el producto'
  }
}

const editar = (producto) => {
  form.value = { ...producto }
  editando.value = true
}

const cancelar = () => {
  form.value = { id: null, nombre: '', descripcion: '', precio: '', stock: '' }
  editando.value = false
}

const eliminar = async (id) => {
  if (confirm('¿Estás seguro de eliminar este producto?')) {
    try {
      await deleteProducto(id)
      mensaje.value = 'Producto eliminado correctamente'
      cargarProductos()
    } catch (e) {
      mensaje.value = 'Error al eliminar el producto'
    }
  }
}

onMounted(cargarProductos)
</script>

<style scoped>
.container { max-width: 900px; margin: 0 auto; padding: 20px; font-family: Arial; }
.form { background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
.form input { display: block; width: 100%; margin: 8px 0; padding: 8px; border-radius: 4px; border: 1px solid #ccc; }
.form button { margin-right: 10px; padding: 8px 16px; background: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer; }
.mensaje { color: green; font-weight: bold; }
table { width: 100%; border-collapse: collapse; }
th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
th { background: #4CAF50; color: white; }
button { padding: 6px 12px; margin: 2px; cursor: pointer; border: none; border-radius: 4px; background: #2196F3; color: white; }
</style>