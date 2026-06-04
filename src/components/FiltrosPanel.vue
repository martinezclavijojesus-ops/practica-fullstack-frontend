<template>
  <div class="filtros-panel">
    <h3>Filtros</h3>

    <div class="filtro-grupo">
      <label>Buscar</label>
      <input v-model="filtros.busqueda" placeholder="Buscar producto..." />
    </div>

    <div class="filtro-grupo">
      <label>Categoría</label>
      <select v-model="filtros.categoria_id">
        <option value="">Todas</option>
        <option v-for="cat in categorias" :key="cat.id" :value="cat.id">
          {{ cat.nombre }}
        </option>
      </select>
    </div>

    <div class="filtro-grupo">
      <label>Precio mínimo</label>
      <input v-model="filtros.precio_min" type="number" placeholder="$0" />
    </div>

    <div class="filtro-grupo">
      <label>Precio máximo</label>
      <input v-model="filtros.precio_max" type="number" placeholder="$99999" />
    </div>

    <div class="filtro-grupo">
      <label>Ordenar por</label>
      <select v-model="filtros.orden">
        <option value="nombre">Nombre A-Z</option>
        <option value="precio">Precio menor</option>
        <option value="precio_desc">Precio mayor</option>
      </select>
    </div>

    <button @click="$emit('limpiar')" class="btn-limpiar">Limpiar filtros</button>
  </div>
</template>

<script setup>
defineProps({
  filtros: { type: Object, required: true },
  categorias: { type: Array, default: () => [] }
})
defineEmits(['limpiar'])
</script>

<style scoped>
.filtros-panel { background: #16213e; padding: 20px; border-radius: 12px; min-width: 220px; }
h3 { color: white; margin-bottom: 16px; }
.filtro-grupo { margin-bottom: 16px; }
label { color: #aaa; font-size: 13px; display: block; margin-bottom: 6px; }
input, select { width: 100%; padding: 8px; border-radius: 6px; border: 1px solid #444; background: #0f3460; color: white; box-sizing: border-box; }
.btn-limpiar { width: 100%; padding: 10px; background: #e74c3c; color: white; border: none; border-radius: 6px; cursor: pointer; margin-top: 8px; }
</style>