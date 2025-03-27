<template>
  <div class="fixed top-5 right-5 space-y-2 z-50">
    <TransitionGroup name="fade">
      <div
        v-for="(message, index) in messages"
        :key="index"
        :class="[
          'px-4 py-3 rounded-lg shadow-lg text-white text-sm cursor-pointer transition-opacity',
          message.type === 'success' ? 'bg-green-500' : 'bg-red-500',
        ]"
        @click="$emit('clear-message', index)"
      >
        {{ message.text }}
      </div>
    </TransitionGroup>
  </div>
</template>

<script setup lang="ts">

defineProps<{
  messages: {type: 'success'|'error', text: string}[]
}>();
</script>

<style>
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
