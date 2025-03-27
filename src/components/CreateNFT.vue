<template>
  <div class="rounded-lg border bg-card text-card-foreground shadow-sm mb-12">
    <div class="flex flex-col space-y-1.5 p-6">
      <h3 class="text-2xl font-semibold leading-none tracking-tight">Create New NFT</h3>
      <p class="text-sm text-muted-foreground">Mint your code snippet as an NFT</p>
    </div>
    <div class="p-6">
      <div class="grid gap-6">
        <div class="grid gap-2">
          <label
            for="code"
            class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Code Snippet
          </label>
          <textarea
            id="code"
            placeholder="Paste your code here..."
            class="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-mono"
            v-model="code"
          ></textarea>
        </div>
        <div class="grid gap-2">
          <label
            for="price"
            class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Price (ETH)
          </label>
          <div class="relative">
            <DollarSign class="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              id="price"
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              class="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 pl-10"
              v-model="price"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="flex items-center p-6 pt-0">
      <button
        class="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full"
        @click="createNFT"
        :disabled="!walletConnected"
      >
        <Code class="mr-2 size-4" />
        Mint NFT
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Code, DollarSign } from 'lucide-vue-next'

const props = defineProps<{
  walletConnected: boolean
}>()

const emit = defineEmits(['create-nft'])

const code = ref('')
const price = ref('')

const createNFT = () => {
  if (!code.value || !price.value) return
  if (!props.walletConnected) {
    alert('Please connect your wallet first')
    return
  }

  emit('create-nft', {
    code: code.value,
    price: Number.parseFloat(price.value),
  })

  // Reset form
  code.value = ''
  price.value = ''
}
</script>
