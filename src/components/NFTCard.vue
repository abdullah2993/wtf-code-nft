<template>
  <div
    class="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col h-[400px] shadow-glow"
    :class="{ 'border-primary': isOwned }"
  >
    <div class="flex flex-col space-y-1.5 p-6 pb-3">
      <h3
        class="text-lg font-semibold leading-none tracking-tight flex justify-between items-center"
      >
        <div class="flex items-center">
          <span>NFT #{{ nft.id }}</span>
          <div v-if="isOwned" class="ml-2 flex items-center text-primary">
            <CheckCircle2 class="size-4 mr-1" />
            <span class="text-xs font-medium">Owned</span>
          </div>
        </div>
        <span class="text-primary">{{ nft.price }} ETH</span>
      </h3>
    </div>
    <div class="p-6 pt-0 flex-grow flex flex-col">
      <div class="bg-muted p-3 rounded-md overflow-auto h-[200px] mb-4">
        <pre class="text-xs font-mono whitespace-pre-wrap">{{ nft.code }}</pre>
      </div>
      <div class="flex items-center justify-between mt-auto text-sm text-muted-foreground">
        <div class="flex items-center">
          <User class="size-4 mr-1" />
          <span class="truncate max-w-[120px]">{{ nft.owner || 'No owner' }}</span>
        </div>
        <div class="flex items-center gap-2">
          <div class="relative">
            <button
              class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-8 px-2 py-0 flex items-center gap-1 text-xs"
              @click="$emit('vote', nft.id)"
              :disabled="isOwned || !walletConnected"
              @mouseenter="showTooltip = isOwned"
              @mouseleave="showTooltip = false"
            >
              <Coins class="size-3" />
              <span>0.01 ETH</span>
              <ThumbsUp class="size-3 ml-1" />
            </button>
            <div
              v-if="isOwned && showTooltip"
              class="z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 absolute bottom-full mb-2 left-1/2 -translate-x-1/2"
            >
              <p>You cannot vote for your own NFT</p>
            </div>
          </div>
          <span class="font-medium">{{ nft.votes }} votes</span>
        </div>
      </div>
    </div>
    <div class="p-6 pt-0 mt-auto">
      <button
        v-if="isOwned"
        class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full"
        disabled
      >
        <CheckCircle2 class="mr-2 size-4" />
        You Own This
      </button>
      <button
        v-else
        class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
        @click="$emit('buy', nft.id)"
        :disabled="!walletConnected"
      >
        <ShoppingCart class="mr-2 size-4" />
        Buy Now
      </button>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { ThumbsUp, User, ShoppingCart, Coins, CheckCircle2 } from 'lucide-vue-next'

defineProps<{
  nft: NFT,
  walletConnected: boolean
  isOwned: boolean
}>()

defineEmits(['vote', 'buy'])

const showTooltip = ref(false)
</script>
