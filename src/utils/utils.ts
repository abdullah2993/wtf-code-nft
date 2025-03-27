export function isOwner(nft: NFT, owner: string): boolean {
  return nft?.owner?.toLowerCase() === owner.toLowerCase()
}

export function shortenAddress(address: string): string {
  if (!address) return ''
  return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
}
