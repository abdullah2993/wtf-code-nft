import { onMounted, onUnmounted } from 'vue'

export function useSystemTheme() {
  // Apply theme based on system preference
  const applySystemTheme = () => {
    const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    document.documentElement.classList.toggle('dark', isDark)
  }

  // Initialize and watch for changes
  onMounted(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    mediaQuery.addEventListener('change', applySystemTheme)
    applySystemTheme() // Set initial theme

    onUnmounted(() => {
      mediaQuery.removeEventListener('change', applySystemTheme)
    })
  })
}
