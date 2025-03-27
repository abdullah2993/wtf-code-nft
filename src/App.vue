<template>
  <div class="container mx-auto py-8 px-4">
    <header class="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
      <h1 class="text-3xl font-bold text-center md:text-left">Code NFT Marketplace</h1>
      <button
        :class="[
          'inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-4 py-2',
          walletConnected
            ? 'bg-background text-foreground border border-input hover:bg-accent hover:text-accent-foreground'
            : 'bg-primary text-primary-foreground hover:bg-primary/90',
        ]"
        @click="connectWallet"
      >
        <Wallet class="mr-2 size-4" />
        {{ walletConnected ? walletAddress : 'Connect MetaMask' }}
      </button>
      <Toaster :messages="messages"/>
    </header>

    <!-- Create NFT Form -->
    <CreateNFT :wallet-connected="walletConnected" @create-nft="handleCreateNFT" />

    <!-- Your NFTs Section -->
    <OwnedNFTList v-if="walletConnected" :nfts="ownedNFTs" />

    <!-- NFT Marketplace -->
    <MarketplaceNFTList
      :nfts="marketplaceNFTs"
      :wallet-connected="walletConnected"
      @vote="handleVote"
      @buy="handleBuy"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { Wallet } from 'lucide-vue-next'
import CreateNFT from '@/components/CreateNFT.vue'
import OwnedNFTList from '@/components/OwnedNFTList.vue'
import MarketplaceNFTList from '@/components/MarketplaceNFTList.vue'
import Toaster from '@/components/Toaster.vue'
import {useSystemTheme} from '@/composables/useSystemTheme';
import { useAppStore } from './stores/app'
import { storeToRefs } from 'pinia'

useSystemTheme();

const store = useAppStore();

const {marketplaceNFTs, ownedNFTs, walletAddress, walletConnected, messages } = storeToRefs(store);
const {buy: handleBuy, vote: handleVote, create: handleCreateNFT, connectWallet} = store;

onMounted(() => {
})
</script>
