<template>
  <v-list-item>
    <template #prepend>
      <v-icon :icon="item.icon" size="large" class="mr-4"></v-icon>
    </template>

    <v-list-item-title>{{ item.name }}</v-list-item-title>
    <v-list-item-subtitle>
      Количество: {{ item.quantity }} | Вес: {{ item.weight }} кг (всего: {{ totalItemWeight }} кг)
    </v-list-item-subtitle>

    <template #append>
      <div class="d-flex align-center ga-2">
        <v-btn icon="mdi-minus" size="small" variant="text" @click="handleDecrease"></v-btn>
        <span class="text-body-1 font-weight-bold">{{ item.quantity }}</span>
        <v-btn icon="mdi-plus" size="small" variant="text" @click="handleIncrease"></v-btn>
        <v-btn
          icon="mdi-delete"
          size="small"
          variant="text"
          color="error"
          @click="handleRemove"
        ></v-btn>
      </div>
    </template>
  </v-list-item>
</template>

<script setup>
import { computed } from 'vue'
import { useInventoryStore } from '@/stores/inventory'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const inventoryStore = useInventoryStore()

const totalItemWeight = computed(() => {
  return (props.item.weight * props.item.quantity).toFixed()
})

function handleIncrease() {
  inventoryStore.increaseQuantity(props.item.id)
}

function handleDecrease() {
  inventoryStore.decreaseQuantity(props.item.id)
}

function handleRemove() {
  inventoryStore.removeItem(props.item.id)
}
</script>
