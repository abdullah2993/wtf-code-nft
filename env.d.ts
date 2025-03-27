/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly ViteContractAddress: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
