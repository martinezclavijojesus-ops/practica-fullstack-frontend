<template>
  <div class="form">
    <h2>{{ editando ? 'Editar Producto' : 'Nuevo Producto' }}</h2>

    <InputField
      label="Nombre del producto"
      name="nombre"
      v-model="nombre"
      placeholder="Ej: Laptop HP"
      :error="errors.nombre || erroresServidor.nombre?.[0]"
    />

    <InputField
      label="Descripción"
      name="descripcion"
      v-model="descripcion"
      placeholder="Descripción del producto"
      :error="errors.descripcion || erroresServidor.descripcion?.[0]"
    />

    <InputField
      label="Precio"
      name="precio"
      type="number"
      v-model="precio"
      placeholder="Ej: 999.99"
      :error="errors.precio || erroresServidor.precio?.[0]"
    />

    <InputField
      label="Stock"
      name="stock"
      type="number"
      v-model="stock"
      placeholder="Ej: 10"
      :error="errors.stock || erroresServidor.stock?.[0]"
    />

    <div class="campo">
      <label>Categoría</label>
      <select v-model="categoria_id">
        <option value="">Sin categoría</option>
        <option v-for="cat in categorias" :key="cat.id" :value="cat.id">
          {{ cat.nombre }}
        </option>
      </select>
      <span class="error-msg" v-if="erroresServidor.categoria_id">
        {{ erroresServidor.categoria_id[0] }}
      </span>
    </div>

    <div class="campo">
      <label>Imagen</label>
      <div v-if="preview" class="preview">
        <img :src="preview" alt="Preview" />
      </div>
      <input type="file" accept="image/*" @change="onImageChange" class="file-input" />
      <span class="error-msg" v-if="erroresServidor.imagen">
        {{ erroresServidor.imagen[0] }}
      </span>
    </div>

    <div class="form-botones">
      <button @click="onSubmit" :disabled="cargando">
        {{ cargando ? 'Guardando...' : editando ? 'Actualizar' : 'Crear' }}
      </button>
      <button v-if="editando" @click="$emit('cancelar')" class="btn-cancel">Cancelar</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useForm, useField } from 'vee-validate'
import { productoSchema } from '../schemas/productoSchema'
import InputField from './InputField.vue'
import axios from 'axios'

const props = defineProps({
  categorias: { type: Array, default: () => [] },
  productoEditar: { type: Object, default: null },
  editando: { type: Boolean, default: false },
})

const emit = defineEmits(['guardado', 'cancelar'])

const { handleSubmit, errors, resetForm, setValues } = useForm({
  validationSchema: productoSchema
})

const { value: nombre }      = useField('nombre')
const { value: descripcion } = useField('descripcion')
const { value: precio }      = useField('precio')
const { value: stock }       = useField('stock')

const categoria_id = ref('')
const imagen = ref(null)
const preview = ref(null)
const cargando = ref(false)
const erroresServidor = ref({})

const token = localStorage.getItem('token')

watch(() => props.productoEditar, (p) => {
  if (p) {
    setValues({
      nombre:      p.nombre,
      descripcion: p.descripcion || '',
      precio:      p.precio,
      stock:       p.stock,
    })
    categoria_id.value = p.categoria_id || ''
    preview.value = p.imagen_url || null
  }
})

const onImageChange = (e) => {
  const file = e.target.files[0]
  if (!file) return
  imagen.value = file
  preview.value = URL.createObjectURL(file)
}

const onSubmit = handleSubmit(async (values) => {
  try {
    cargando.value = true
    erroresServidor.value = {}

    const fd = new FormData()
    fd.append('nombre', values.nombre)
    fd.append('descripcion', values.descripcion || '')
    fd.append('precio', values.precio)
    fd.append('stock', values.stock)
    if (categoria_id.value) fd.append('categoria_id', categoria_id.value)
    if (imagen.value) fd.append('imagen', imagen.value)

    if (props.editando && props.productoEditar) {
      await axios.post(
        `http://localhost:8000/api/productos/${props.productoEditar.id}?_method=PUT`,
        fd,
        { headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` } }
      )
    } else {
      await axios.post(
        'http://localhost:8000/api/productos',
        fd,
        { headers: { 'Content-Type': 'multipart/form-data', Authorization: `Bearer ${token}` } }
      )
    }

    resetForm()
    categoria_id.value = ''
    imagen.value = null
    preview.value = null
    emit('guardado')

  } catch (e) {
    if (e.response?.status === 422) {
      erroresServidor.value = e.response.data.errors
    }
  } finally {
    cargando.value = false
  }
})
</script>

<style scoped>
.form { background: #0f3460; padding: 20px; border-radius: 12px; margin-bottom: 24px; }
.form h2 { color: white; margin-bottom: 16px; }
.campo { margin-bottom: 16px; }
.campo label { display: block; color: #aaa; font-size: 13px; margin-bottom: 6px; }
.campo select { display: block; width: 100%; padding: 10px; border-radius: 6px; border: 1px solid #444; background: #16213e; color: white; box-sizing: border-box; }
.file-input { display: block; width: 100%; padding: 10px; border-radius: 6px; border: 1px solid #444; background: #16213e; color: #aaa; box-sizing: border-box; }
.preview img { width: 200px; border-radius: 8px; margin-bottom: 8px; }
.error-msg { color: #e74c3c; font-size: 12px; margin-top: 4px; display: block; }
.form-botones { display: flex; gap: 8px; margin-top: 16px; }
.form-botones button { padding: 10px 20px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer; }
.btn-cancel { background: #888 !important; }
</style>