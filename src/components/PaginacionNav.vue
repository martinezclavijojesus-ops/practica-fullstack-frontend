<template>
  <div class="paginacion" v-if="meta.last_page > 1">
    <button @click="$emit('cambio-pagina', 1)" :disabled="meta.current_page === 1">«</button>
    <button @click="$emit('cambio-pagina', meta.current_page - 1)" :disabled="meta.current_page === 1">‹</button>

    <span class="info">Página {{ meta.current_page }} de {{ meta.last_page }} ({{ meta.total }} productos)</span>

    <button @click="$emit('cambio-pagina', meta.current_page + 1)" :disabled="meta.current_page === meta.last_page">›</button>
    <button @click="$emit('cambio-pagina', meta.last_page)" :disabled="meta.current_page === meta.last_page">»</button>
  </div>
</template>

<script setup>
defineProps({ meta: { type: Object, default: () => ({}) } })
defineEmits(['cambio-pagina'])
</script>

<style scoped>
.paginacion { display: flex; align-items: center; gap: 8px; justify-content: center; margin-top: 32px; }
button { padding: 8px 14px; background: #16213e; color: white; border: 1px solid #444; border-radius: 6px; cursor: pointer; font-size: 16px; }
button:disabled { opacity: 0.4; cursor: not-allowed; }
button:hover:not(:disabled) { background: #4CAF50; }
.info { color: #aaa; padding: 0 16px; font-size: 14px; }
</style>