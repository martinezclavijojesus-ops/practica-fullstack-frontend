<template>
  <div>
    <h1>Gestión de Productos</h1>

    <div class="form">
      <h2>{{ editando ? 'Editar Producto' : 'Nuevo Producto' }}</h2>
      <input v-model="form.nombre" placeholder="Nombre" />
      <input v-model="form.descripcion" placeholder="Descripción" />
      <input v-model="form.precio" placeholder="Precio" type="number" />
      <input v-model="form.stock" placeholder="Stock" type="number" />
      <button @click="guardar">{{ editando ? 'Actualizar' : 'Crear' }}</button>
      <button v-if="editando" @click="cancelar" class="btn-cancel">Cancelar</button>
    </div>

    <p v-if="mensaje" class="mensaje">{{ mensaje }}</p>

    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Precio</th>
          <th>Stock</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="producto in productos" :key="producto.id">
          <td>{{ producto.id }}</td>
          <td>{{ producto.nombre }}</td>
          <td>${{ producto.precio }}</td>
          <td>{{ producto.stock }}</td>
          <td>
            <button @click="editar(producto)">Editar</button>
            <button @click="eliminar(producto.id)" class="btn-delete">Eliminar</button>
            <router-link :to="`/catalogo/${producto.id}`" class="btn-ver">Ver</router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getProductos, createProducto, updateProducto, deleteProducto } from '../../services/productoService'

const productos = ref([])
const mensaje = ref('')
const editando = ref(false)
const form = ref({ id: null, nombre: '', descripcion: '', precio: '', stock: '' })

const cargar = async () => {
  const res = await getProductos()
  productos.value = res.data
}

const guardar = async () => {
  try {
    if (editando.value) {
      await updateProducto(form.value.id, form.value)
      mensaje.value = 'Producto actualizado'
    } else {
      await createProducto(form.value)
      mensaje.value = 'Producto creado'
    }
    cancelar()
    cargar()
  } catch (e) {
    mensaje.value = 'Error al guardar'
  }
}

const editar = (p) => { form.value = { ...p }; editando.value = true }
const cancelar = () => { form.value = { id: null, nombre: '', descripcion: '', precio: '', stock: '' }; editando.value = false }
const eliminar = async (id) => {
  if (confirm('¿Eliminar este producto?')) {
    await deleteProducto(id)
    mensaje.value = 'Producto eliminado'
    cargar()
  }
}

onMounted(cargar)
</script>

<style scoped>
h1 { color: white; margin-bottom: 24px; }
.form { background: #0f3460; padding: 20px; border-radius: 12px; margin-bottom: 24px; }
.form h2 { color: white; margin-bottom: 16px; }
.form input { display: block; width: 100%; padding: 10px; margin: 8px 0; border-radius: 6px; border: 1px solid #444; background: #16213e; color: white; box-sizing: border-box; }
.form button { padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer; margin-right: 8px; }
.btn-cancel { background: #888 !important; }
.mensaje { color: #4CAF50; margin-bottom: 16px; }
table { width: 100%; border-collapse: collapse; }
th { background: #0f3460; color: white; padding: 12px; text-align: left; }
td { padding: 12px; border-bottom: 1px solid #333; color: #ddd; }
button { padding: 6px 12px; border: none; border-radius: 4px; cursor: pointer; background: #2196F3; color: white; margin-right: 4px; }
.btn-delete { background: #e74c3c; }
.btn-ver { background: #4CAF50; color: white; padding: 6px 12px; border-radius: 4px; text-decoration: none; font-size: 14px; }
</style>