import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

export const useInventoryStore = defineStore('inventory', () => {
  // state
  const items = ref([])

  // getters
  const totalCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const totalWeight = computed(() => {
    return items.value.reduce((sum, item) => sum + item.weight * item.quantity, 0)
  })

  // actions
  function addItem(newItem) {
    const existingItem = items.value.find(
      (item) => item.name === newItem.name && item.weight === newItem.weight,
    )

    if (existingItem) {
      existingItem.quantity += newItem.quantity || 1
    } else {
      const item = {
        id: Date.now() + Math.random(),
        name: newItem.name,
        icon: newItem.icon,
        weight: newItem.weight,
        quantity: newItem.quantity || 1,
      }
      items.value.push(item)
    }
  }

  function increaseQuantity(id) {
    const item = items.value.find((item) => item.id === id)
    if (item) {
      item.quantity++
    }
  }

  function decreaseQuantity(id) {
    const item = items.value.find((item) => item.id === id)
    if (item) {
      item.quantity--
      if (item.quantity <= 0) {
        removeItem(id)
      }
    }
  }

  function removeItem(id) {
    const index = items.value.findIndex((item) => item.id === id)
    if (index !== -1) {
      items.value.splice(index, 1)
    }
  }

  // грузим из localStorage
  function loadFromLocalStorage() {
    const stored = localStorage.getItem('inventory-items')
    if (stored) {
      try {
        items.value = JSON.parse(stored)
      } catch (e) {
        console.error('Ошибка загрузки данных из localStorage:', e)
      }
    }
  }

  // сохраняем в localStorage
  function saveToLocalStorage() {
    localStorage.setItem('inventory-items', JSON.stringify(items.value))
  }

  let isInitialLoad = true
  loadFromLocalStorage()
  isInitialLoad = false

  watch(
    items,
    () => {
      if (!isInitialLoad) {
        saveToLocalStorage()
      }
    },
    { deep: true },
  )

  return {
    items,
    totalCount,
    totalWeight,
    addItem,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    saveToLocalStorage,
  }
})
