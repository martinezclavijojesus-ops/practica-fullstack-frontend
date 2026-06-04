<template>
  <div class="catalogo">
    <nav class="topbar">
      <span class="brand">🛒 TiendaVue</span>
      <div class="links">
        <router-link to="/">Home</router-link>
        <router-link to="/admin">Admin</router-link>
        <CartIcon />
      </div>
    </nav>

    <div class="contenido">
      <h1>Catálogo de Productos</h1>

      <div class="layout">
        <FiltrosPanel
          :filtros="filtros"
          :categorias="categorias"
          @limpiar="limpiar"
        />

        <div class="productos-area">
          <!-- Tabs de categorías -->
          <div class="tabs">
            <button
              @click="filtros.categoria_id = ''; filtros.pagina = 1"
              :class="{ activo: filtros.categoria_id === '' }"
              class="tab"
            >Todos</button>
            <button
              v-for="cat in categorias"
              :key="cat.id"
              @click="filtros.categoria_id = cat.id; filtros.pagina = 1"
              :class="{ activo: filtros.categoria_id === cat.id }"
              class="tab"
            >{{ cat.nombre }}</button>
          </div>

          <div v-if="cargando" class="spinner">Cargando productos...</div>

          <div class="cards" v-else>
            <div v-for="producto in resultado.data" :key="producto.id" class="card">
              <img
                :src="producto.imagen_url || '/img/placeholder.png'"
                :alt="producto.nombre"
                class="producto-imagen"
                @error="e => e.target.src = '/img/placeholder.png'"
              />
              <div class="card-body">
                <span v-if="producto.categoria" class="categoria-badge">
                  {{ producto.categoria.nombre }}
                </span>
                <h3>{{ producto.nombre }}</h3>
                <p>{{ producto.descripcion }}</p>
                <p class="precio">${{ producto.precio }}</p>
                <p class="stock">Stock: {{ producto.stock }}</p>
                <div class="card-botones">
                  <router-link :to="`/catalogo/${producto.id}`" class="btn-sm">Ver detalle</router-link>
                  <button @click="carrito.agregar(producto)" class="btn-carrito">
                    <template v-if="carrito.cantidadDeProducto(producto.id) > 0">
                      En carrito ({{ carrito.cantidadDeProducto(producto.id) }})
                    </template>
                    <template v-else>
                      Agregar al carrito
                    </template>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <p v-if="!cargando && resultado.data?.length === 0" class="vacio">No se encontraron productos.</p>

          <PaginacionNav
            :meta="resultado.meta || {}"
            @cambio-pagina="filtros.pagina = $event"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'
import { useCarritoStore } from '../stores/carrito'
import { useFiltros } from '../composables/useFiltros'
import CartIcon from '../components/CartIcon.vue'
import FiltrosPanel from '../components/FiltrosPanel.vue'
import PaginacionNav from '../components/PaginacionNav.vue'

const route = useRoute()
const carrito = useCarritoStore()
const { filtros, limpiar } = useFiltros()

const categorias = ref([])
const resultado = ref({ data: [], meta: {} })
const cargando = ref(false)

let debounceTimer = null

const cargarProductos = async () => {
  cargando.value = true
  try {
    const res = await axios.get('http://localhost:8000/api/productos', {
      params: {
        busqueda:     filtros.busqueda,
        categoria_id: filtros.categoria_id,
        precio_min:   filtros.precio_min,
        precio_max:   filtros.precio_max,
        page:         filtros.pagina,
        orden:        filtros.orden === 'precio_desc' ? 'precio' : filtros.orden,
        dir:          filtros.orden === 'precio_desc' ? 'desc' : 'asc',
      }
    })
    resultado.value = res.data
  } finally {
    cargando.value = false
  }
}

watch(filtros, () => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(cargarProductos, 300)
}, { deep: true })

watch(() => route.query, cargarProductos)

onMounted(async () => {
  const catRes = await axios.get('http://localhost:8000/api/categorias')
  categorias.value = catRes.data.data
  cargarProductos()
})
</script>

<style scoped>
.catalogo { background: #1a1a2e; min-height: 100vh; color: white; }
.topbar { display: flex; justify-content: space-between; align-items: center; padding: 16px 32px; background: #16213e; }
.brand { font-size: 20px; font-weight: bold; }
.links { display: flex; align-items: center; gap: 20px; }
.links a { color: #aaa; text-decoration: none; }
.links a:hover { color: white; }
.contenido { padding: 40px 32px; }
h1 { margin-bottom: 24px; }
.layout { display: flex; gap: 24px; align-items: flex-start; }
.productos-area { flex: 1; }
.tabs { display: flex; gap: 10px; margin-bottom: 24px; flex-wrap: wrap; }
.tab { padding: 8px 20px; border: none; border-radius: 20px; cursor: pointer; background: #16213e; color: #aaa; font-size: 14px; }
.tab.activo { background: #4CAF50; color: white; }
.tab:hover { background: #0f3460; color: white; }
.spinner { color: #aaa; text-align: center; padding: 40px; font-size: 18px; }
.cards { display: flex; gap: 20px; flex-wrap: wrap; }
.card { background: #16213e; border-radius: 12px; width: 220px; overflow: hidden; }
.producto-imagen { width: 100%; height: 140px; object-fit: cover; }
.card-body { padding: 16px; }
.categoria-badge { background: #0f3460; color: #4CAF50; padding: 4px 10px; border-radius: 12px; font-size: 12px; margin-bottom: 8px; display: inline-block; }
.card-body h3 { margin: 8px 0; font-size: 15px; }
.card-body p { color: #aaa; font-size: 13px; }
.precio { color: #4CAF50 !important; font-size: 16px !important; font-weight: bold; }
.stock { color: #2196F3 !important; }
.card-botones { display: flex; flex-direction: column; gap: 8px; margin-top: 12px; }
.btn-sm { display: inline-block; background: #2196F3; color: white; padding: 8px 16px; border-radius: 6px; text-decoration: none; font-size: 13px; text-align: center; }
.btn-carrito { width: 100%; padding: 8px; background: #4CAF50; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 13px; }
.vacio { color: #aaa; text-align: center; margin-top: 40px; }
</style>