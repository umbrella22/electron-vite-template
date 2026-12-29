<template>
  <title-bar v-if="!isWeb" />
  <div class="main">
    <router-view v-slot="{ Component }">
      <component :is="Component" />
    </router-view>
  </div>
</template>

<script setup lang="ts">
import TitleBar from '@renderer/components/title-bar/title-bar.vue'
import { ipc } from '@renderer/utils/ipcRenderer'
import { onMounted } from 'vue'
const isWeb = __ISWEB__
onMounted(() => {
  if (!isWeb) ipc.app.winReady()
})
</script>

<style scoped>
.main {
  padding-top: 30px;
  box-sizing: border-box;
}
</style>
