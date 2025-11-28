<template>
  <v-card>
    <v-card-title>Статистика инвентаря</v-card-title>
    <v-card-text>
      <v-row>
        <v-col cols="12" md="6">
          <v-card variant="outlined" color="primary">
            <v-card-text>
              <div class="text-caption text-grey">Общее количество предметов</div>
              <div class="text-h4 font-weight-bold">{{ totalCount }}</div>
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" md="6">
          <v-card variant="outlined" color="secondary">
            <v-card-text>
              <div class="text-caption text-grey">Суммарный вес</div>
              <div class="text-h4 font-weight-bold">{{ formattedTotalWeight }} кг</div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { computed } from 'vue'
import { useInventoryStore } from '@/stores/inventory'

const inventoryStore = useInventoryStore()

const totalCount = computed(() => inventoryStore.totalCount)

const formattedTotalWeight = computed(() => {
  return inventoryStore.totalWeight.toFixed()
})
</script>
