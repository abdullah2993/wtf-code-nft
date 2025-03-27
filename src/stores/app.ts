import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { isOwner, shortenAddress } from '@/utils/utils'
import { ethers } from 'ethers'
import ContractMeta from './../../WTFCodeNFT.json'

export const useAppStore = defineStore('app', () => {
  const walletAddress = ref('')
  const nfts = ref<NFT[]>([])
  const contract = ref<ethers.Contract>()
  const messages = ref<{ type: 'success' | 'error'; text: string }[]>([])

  const ownedNFTs = computed<NFT[]>(() => {
    console.log('Computing ownedNFTs with wallet:', walletAddress.value)
    return nfts.value.filter((nft) => isOwner(nft, walletAddress.value))
  })

  const marketplaceNFTs = computed<NFT[]>(() => {
    return nfts.value.filter((nft) => !isOwner(nft, walletAddress.value))
  })

  const displayWalletAddress = computed<string>(() => {
    return shortenAddress(walletAddress.value)
  })

  const walletConnected = computed<boolean>(() => {
    return !!walletAddress.value
  })

  async function connectWallet() {
    try {
      if (walletConnected.value) {
        return
      }

      if (typeof window.ethereum === 'undefined') {
        walletAddress.value = ''
        window.open('https://metamask.io/download.html', '_blank')
        return
      }

      const provider = new ethers.BrowserProvider(window.ethereum)

      const signer = await provider.getSigner()
      walletAddress.value = await signer.getAddress()
      const contr = new ethers.Contract(
        import.meta.env.ViteContractAddress,
        ContractMeta.abi,
        signer,
      )

      const events = ['NFTCreated', 'NFTVoted', 'NFTPurchased']
      events.forEach((e) => {
        contr.on(e, () => load())
      })

      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        walletAddress.value = accounts[0] || ''
      })

      contract.value = contr
      load()
    } catch (err) {
      console.error(err)
    }
  }

  async function load() {
    if (!contract.value) {
      return
    }

    const count = await contract.value.tokenCounter()
    const res: NFT[] = []

    for (let i = 0; i < count; i++) {
      const [nft, owner, tokenURI, price] = await Promise.all([
        contract.value.oneLiners(i),
        contract.value.ownerOf(i),
        contract.value.tokenURI(i),
        contract.value.getCurrentPrice(i),
      ])
      res.push({
        id: i,
        code: nft.code,
        basePrice: ethers.formatEther(nft.basePrice),
        votes: nft.votes.toString(),
        price: ethers.formatEther(price),
        owner,
        tokenURI,
      })
    }
    nfts.value = res
  }

  async function vote(id: string) {
    try {
      const voteFee = await contract.value!.VOTE_FEE()
      const tx = await contract.value!.voteNFT(id, { value: voteFee })
      await tx.wait()
      setMessage('Successfully voted NFT')
    } catch (err) {
      console.error(err)
      setError('Unable to vote NFT')
    }
  }

  async function buy(id: string) {
    try {
      const price = await contract.value!.getCurrentPrice(id)
      const tx = await contract.value!.purchaseNFT(id, { value: price })
      await tx.wait()
      setMessage('Successfully bought NFT')
    } catch (err) {
      console.error(err)
      setError('Unable to buy NFT')
    }
  }

  async function create(code: string, basePrice: number) {
    try {
      const creationFee = await contract.value!.CREATION_FEE()
      const tx = await contract.value!.createNFT(code, ethers.parseEther(basePrice.toString()), {
        value: creationFee,
      })
      await tx.wait()
      setMessage('Successfully created NFT')
    } catch (err) {
      console.error(err)
      setError('Unable to create NFT')
    }
  }

  function setError(text: string) {
    messages.value.push({ text, type: 'error' })
    queueMessageDeletion()
  }

  function setMessage(text: string) {
    messages.value.push({ text, type: 'success' })
    queueMessageDeletion()
  }

  function queueMessageDeletion() {
    setTimeout(() => messages.value.shift(), 5000)
  }

  return {
    nfts,
    walletAddress,
    ownedNFTs,
    marketplaceNFTs,
    displayWalletAddress,
    messages,
    connectWallet,
    load,
    vote,
    buy,
    create,
    walletConnected,
  }
})
