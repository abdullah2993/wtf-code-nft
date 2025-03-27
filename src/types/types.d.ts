type NFT = {
  id: number
  code: string
  basePrice: string
  votes: string
  price: string
  owner: string
  tokenURI: string
}

interface Window {
  ethereum?: import('ethers').BrowserProvider & import('ethers').Eip1193Provider
}
