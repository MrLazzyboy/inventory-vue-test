<template>
  <v-card>
    <v-card-title>Инвентарь</v-card-title>
    <v-card-text>
      <div v-if="items.length > 0" class="d-md-none">
        <InventoryItem v-for="item in items" :key="item.id" :item="item" class="mb-2" />
      </div>

      <div v-if="items.length > 0" class="d-none d-md-block">
        <v-data-table
          :items="items"
          :headers="headers"
          item-value="id"
          class="elevation-0"
          hide-default-footer
        >
          <template #item.icon="{ item }">
            <v-icon :icon="item.icon" size="large"></v-icon>
          </template>

          <template #item.name="{ item }">
            <span class="font-weight-medium">{{ item.name }}</span>
          </template>

          <template #item.quantity="{ item }">
            <div class="d-flex align-center ga-2">
              <v-btn
                icon="mdi-minus"
                size="small"
                variant="text"
                @click="inventoryStore.decreaseQuantity(item.id)"
              ></v-btn>
              <span class="text-body-1 font-weight-bold">{{ item.quantity }}</span>
              <v-btn
                icon="mdi-plus"
                size="small"
                variant="text"
                @click="inventoryStore.increaseQuantity(item.id)"
              ></v-btn>
            </div>
          </template>

          <template #item.weight="{ item }"> {{ item.weight }} кг </template>

          <template #item.totalWeight="{ item }">
            {{ (item.weight * item.quantity).toFixed() }} кг
          </template>

          <template #item.actions="{ item }">
            <v-btn
              icon="mdi-delete"
              size="small"
              variant="text"
              color="error"
              @click="inventoryStore.removeItem(item.id)"
            ></v-btn>
          </template>
        </v-data-table>
      </div>

      <div v-if="items.length === 0">
        <v-alert type="info" variant="tonal" class="mt-4">
          Инвентарь пуст. Добавьте предметы через форму выше.
        </v-alert>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'
import { useInventoryStore } from '@/stores/inventory'
import InventoryItem from './InventoryItem.vue'

const inventoryStore = useInventoryStore()

const items = computed(() => inventoryStore.items)

const headers = [
  { title: 'Иконка', key: 'icon', sortable: false, width: '80px' },
  { title: 'Название', key: 'name', sortable: true },
  { title: 'Количество', key: 'quantity', sortable: false, width: '150px' },
  { title: 'Вес (кг)', key: 'weight', sortable: true, width: '120px' },
  { title: 'Общий вес (кг)', key: 'totalWeight', sortable: true, width: '160px' },
  { title: 'Действия', key: 'actions', sortable: false, width: '100px', align: 'end' },
]
</script>
