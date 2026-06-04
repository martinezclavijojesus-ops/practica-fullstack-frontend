import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import InputField from '../components/InputField.vue'

describe('InputField', () => {
  it('muestra el label correctamente', () => {
    const wrapper = mount(InputField, {
      props: { label: 'Nombre del producto', modelValue: '' }
    })
    expect(wrapper.text()).toContain('Nombre del producto')
  })

  it('muestra el mensaje de error cuando se pasa error', () => {
    const wrapper = mount(InputField, {
      props: {
        label: 'Precio',
        modelValue: '',
        error: 'El precio es obligatorio'
      }
    })
    expect(wrapper.text()).toContain('El precio es obligatorio')
  })

  it('no muestra error cuando no hay error', () => {
    const wrapper = mount(InputField, {
      props: { label: 'Stock', modelValue: '10', error: '' }
    })
    expect(wrapper.find('.error-msg').exists()).toBe(false)
  })

  it('emite update:modelValue al escribir', async () => {
    const wrapper = mount(InputField, {
      props: { label: 'Nombre', modelValue: '' }
    })
    await wrapper.find('input').setValue('Laptop')
    expect(wrapper.emitted('update:modelValue')).toBeTruthy()
    expect(wrapper.emitted('update:modelValue')[0]).toEqual(['Laptop'])
  })

  it('aplica clase input-error cuando hay error', () => {
    const wrapper = mount(InputField, {
      props: {
        label: 'Nombre',
        modelValue: '',
        error: 'Campo requerido'
      }
    })
    expect(wrapper.find('input').classes()).toContain('input-error')
  })
})