<script setup lang="ts">
import Appbar from "@/components/Appbar.vue";
</script>

<template>
  <v-app>
    <Appbar />
    <v-main>
      <v-sheet color="background">
        <v-container max-width="1300">
          <RouterView />
        </v-container>
      </v-sheet>
    </v-main>
  </v-app>
</template>

<style scoped></style>
