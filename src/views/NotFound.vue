<template>
  <div class="notfound">
    <h1>404</h1>
    <p>Página no encontrada</p>
    <router-link to="/" class="btn">Volver al inicio</router-link>
  </div>
</template>

<style scoped>
.notfound { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; background: #1a1a2e; color: white; text-align: center; }
h1 { font-size: 120px; margin: 0; color: #e74c3c; }
p { font-size: 24px; color: #aaa; margin-bottom: 32px; }
.btn { background: #4CAF50; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; }
</style>