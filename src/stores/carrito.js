// stores/carrito.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCarritoStore = defineStore('carrito', () => {
  // Cargar carrito desde localStorage si existe
  const productos = ref(JSON.parse(localStorage.getItem('carrito')) || [])

  const totalProductos = computed(() => productos.value.length)

  // =========================
  // ENTRADAS
  // =========================

  // Agregar entrada con cantidad desde modal
  function agregarEntradaCantidad(evento, cantidad) {
    const index = productos.value.findIndex(
      p => p.id === evento.id && p.tipo === 'evento'
    )
    if (index !== -1) {
      // Sumar solo la cantidad seleccionada
      productos.value[index].cantidad += Number(cantidad)
    } else {
      productos.value.push({
        id: evento.id,
        tipo: 'evento',
        nombre: evento.nombreEvento,
        cantidad: Number(cantidad),
        fecha: evento.fecha,
        ciudad: evento.ciudad,
        recinto: evento.recinto,
        capacidad: evento.capacidad,
        imagen: evento.imagen_url
      })
    }
    guardarCarrito()
  }

  // Agregar +1 desde mini carrito
  function agregarEntradaUno(evento) {
    const index = productos.value.findIndex(
      p => p.id === evento.id && p.tipo === 'evento'
    )
    if (index !== -1) {
      productos.value[index].cantidad++
      guardarCarrito()
    }
  }

  // =========================
  // MERCH
  // =========================

  // Agregar merch con cantidad desde modal
  function agregarMerchCantidad(merch, cantidad) {
    const index = productos.value.findIndex(
      p => p.id === merch.id && p.tipo === 'merch'
    )
    if (index !== -1) {
      productos.value[index].cantidad += Number(cantidad)
    } else {
      productos.value.push({
        id: merch.id,
        tipo: 'merch',
        nombre: merch.nombre,
        cantidad: Number(cantidad),
        precio: merch.precio,
        imagen: merch.imagen_url
      })
    }
    guardarCarrito()
  }

  // Agregar +1 desde mini carrito
  function agregarMerchUno(merch) {
    const index = productos.value.findIndex(
      p => p.id === merch.id && p.tipo === 'merch'
    )
    if (index !== -1) {
      productos.value[index].cantidad++
      guardarCarrito()
    }
  }

  // Quitar 1 unidad (para entradas o merch)
  function quitarProducto(producto) {
    const index = productos.value.findIndex(p => p.id === producto.id)
    if (index !== -1) {
      if (productos.value[index].cantidad > 1) {
        productos.value[index].cantidad--
      } else {
        productos.value.splice(index, 1)
      }
      guardarCarrito()
    }
  }

  function limpiarCarrito() {
    productos.value = []
    guardarCarrito()
  }

  // Guardar en localStorage
  function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(productos.value))
  }

  return {
    productos,
    totalProductos,
    agregarEntradaCantidad,
    agregarEntradaUno,
    agregarMerchCantidad,
    agregarMerchUno,
    quitarProducto,
    limpiarCarrito
  }
})
