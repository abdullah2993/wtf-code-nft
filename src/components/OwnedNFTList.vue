<template>
  <div class="mb-8">
    <h2 class="text-2xl font-semibold mb-4">Your NFTs</h2>
    <div v-if="nfts.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <NFTCard
        v-for="nft in nfts"
        :key="nft.id"
        :nft="nft"
        :is-owned="true"
        :wallet-connected="true"
      />
    </div>
    <div v-else class="text-center p-8 bg-muted/50 rounded-lg border">
      <p class="text-muted-foreground">
        You don't own any NFTs yet. Buy one from the marketplace or create your own!
      </p>
    </div>
  </div>
</template>
<script setup lang="ts">
import NFTCard from './NFTCard.vue'

defineProps<{
  nfts: NFT[];
}>();
</script>
