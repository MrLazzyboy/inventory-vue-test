<template>
  <v-card class="mb-4">
    <v-card-title>Добавить предмет</v-card-title>
    <v-card-text>
      <v-form @submit.prevent="handleSubmit">
        <v-text-field
          v-model="form.name"
          label="Название предмета"
          required
          class="mb-2"
        ></v-text-field>

        <v-autocomplete
          v-model="form.icon"
          :items="iconOptions"
          label="Иконка"
          required
          item-title="title"
          item-value="value"
          class="mb-2"
        >
          <template #item="{ props, item }">
            <v-list-item v-bind="props">
              <template #prepend>
                <v-icon :icon="item.raw.icon" class="mr-2"></v-icon>
              </template>
            </v-list-item>
          </template>
          <template #selection="{ item }">
            <v-icon :icon="item.raw.icon" class="mr-2"></v-icon>
            <span>{{ item.raw.title }}</span>
          </template>
        </v-autocomplete>

        <v-text-field
          v-model.number="form.weight"
          label="Вес (кг)"
          type="number"
          required
          min="1"
          step="1"
          class="mb-2"
        ></v-text-field>

        <v-text-field
          v-model.number="form.quantity"
          label="Количество"
          type="number"
          required
          min="1"
          class="mb-4"
        ></v-text-field>

        <v-btn type="submit" color="primary" :disabled="formDisabled">Добавить предмет</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useInventoryStore } from '@/stores/inventory'
import { getIconOptions } from '@/utils/iconList'

const inventoryStore = useInventoryStore()

const form = reactive({
  name: '',
  icon: null,
  weight: 0,
  quantity: 1,
})

const iconOptions = getIconOptions()

const formDisabled = computed(() => {
  return (
    form.name === '' ||
    form.icon === null ||
    form.weight === 0 ||
    form.quantity === 0 ||
    form.weight < 1 ||
    form.quantity < 1
  )
})

function handleSubmit() {
  inventoryStore.addItem({
    name: form.name,
    icon: form.icon,
    weight: Number(form.weight),
    quantity: Number(form.quantity),
  })

  form.name = ''
  form.icon = null
  form.weight = 0
  form.quantity = 1
}
</script>
