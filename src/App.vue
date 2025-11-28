<template>
  <v-app>
    <v-app-bar color="primary" prominent>
      <v-app-bar-title>Мини-инвентарь</v-app-bar-title>
    </v-app-bar>

    <v-main>
      <v-container>
        <AddItemForm />
        <InventoryList class="my-4" />
        <InventorySummary />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import AddItemForm from './components/AddItemForm.vue'
import InventoryList from './components/InventoryList.vue'
import InventorySummary from './components/InventorySummary.vue'
</script>
