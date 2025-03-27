<template>
  <div>
    <h2 class="text-2xl font-semibold mb-6">NFT Marketplace</h2>
    <div v-if="nfts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NFTCard
        v-for="nft in nfts"
        :key="nft.id"
        :nft="nft"
        :is-owned="false"
        :wallet-connected="walletConnected"
        @vote="$emit('vote', $event)"
        @buy="$emit('buy', $event)"
      />
    </div>
    <div v-else class="text-center p-8 bg-muted/50 rounded-lg border border-muted">
      <p class="text-muted-foreground">No NFTs available in the marketplace right now.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import NFTCard from './NFTCard.vue'

defineProps<{
  nfts: NFT[],
  walletConnected: boolean
}>()

defineEmits(['vote', 'buy'])
</script>
