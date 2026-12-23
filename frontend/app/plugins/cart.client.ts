export default defineNuxtPlugin((nuxtApp) => {
    const { items } = useCart()

    nuxtApp.hook('app:mounted', () => {
        const saved = localStorage.getItem('cart')
        if (saved) {
            items.value = JSON.parse(saved)
        }

        watch(items, (value) => {
            localStorage.setItem('cart', JSON.stringify(value))
        }, { deep: true })
    })
})