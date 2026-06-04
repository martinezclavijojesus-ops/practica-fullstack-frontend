import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import PaginacionNav from '../components/PaginacionNav.vue'

describe('PaginacionNav', () => {
  const meta = {
    current_page: 2,
    last_page: 5,
    total: 75
  }

  it('muestra la pagina actual y total', () => {
    const wrapper = mount(PaginacionNav, { props: { meta } })
    expect(wrapper.text()).toContain('2')
    expect(wrapper.text()).toContain('5')
    expect(wrapper.text()).toContain('75')
  })

  it('emite cambio-pagina al hacer click en siguiente', async () => {
    const wrapper = mount(PaginacionNav, { props: { meta } })
    const botones = wrapper.findAll('button')
    await botones[2].trigger('click')
    expect(wrapper.emitted('cambio-pagina')).toBeTruthy()
    expect(wrapper.emitted('cambio-pagina')[0]).toEqual([3])
  })

  it('boton anterior esta deshabilitado en primera pagina', () => {
    const wrapper = mount(PaginacionNav, {
      props: {
        meta: { current_page: 1, last_page: 5, total: 75 }
      }
    })
    const botones = wrapper.findAll('button')
    expect(botones[0].attributes('disabled')).toBeDefined()
    expect(botones[1].attributes('disabled')).toBeDefined()
  })

  it('boton siguiente esta deshabilitado en ultima pagina', () => {
    const wrapper = mount(PaginacionNav, {
      props: {
        meta: { current_page: 5, last_page: 5, total: 75 }
      }
    })
    const botones = wrapper.findAll('button')
    expect(botones[2].attributes('disabled')).toBeDefined()
    expect(botones[3].attributes('disabled')).toBeDefined()
  })

  it('no muestra paginacion si solo hay una pagina', () => {
    const wrapper = mount(PaginacionNav, {
      props: {
        meta: { current_page: 1, last_page: 1, total: 10 }
      }
    })
    expect(wrapper.find('.paginacion').exists()).toBe(false)
  })
})