<template>
  <div class="campo">
    <label>{{ label }}</label>
    <input
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :class="{ 'input-error': error }"
      @input="$emit('update:modelValue', $event.target.value)"
    />
    <span class="error-msg" v-if="error">{{ error }}</span>
  </div>
</template>

<script setup>
defineProps({
  label:       { type: String, required: true },
  modelValue:  { type: [String, Number], default: '' },
  placeholder: { type: String, default: '' },
  type:        { type: String, default: 'text' },
  error:       { type: String, default: '' },
})

defineEmits(['update:modelValue'])
</script>

<style scoped>
.campo { margin-bottom: 16px; }
label { display: block; color: #aaa; font-size: 13px; margin-bottom: 6px; }
input { display: block; width: 100%; padding: 10px; border-radius: 6px; border: 1px solid #444; background: #16213e; color: white; box-sizing: border-box; font-size: 14px; }
input.input-error { border-color: #e74c3c; }
.error-msg { color: #e74c3c; font-size: 12px; margin-top: 4px; display: block; }
</style>