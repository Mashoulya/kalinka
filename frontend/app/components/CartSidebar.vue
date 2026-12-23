<script setup lang="ts">
const { items, total, updateQuantity, clearCart } = useCart()

</script>

<template>
    <aside class="md:col-span-1 md:sticky md:top-0 md:h-screen md:overflow-y-auto bg-white text-black">
        <div class="flex flex-col h-full">
            <!-- Items List -->
            <div class="flex-1 overflow-y-auto">
                <div v-for="item in items" :key="item.product.id" class="p-4 border-b border-gray-200">
                    <div class="flex gap-2">
                        <img :src="item.product.photo || '/images/milk.jpg'" :alt="item.product.name" class="w-12 h-12 object-cover rounded">
                        <p class="text-sm font-medium flex-1">{{ item.product.name }}</p>
                    </div>
                    <div class="flex gap-2 items-center justify-between mt-2">
                        <QuantitySelector :model-value="item.quantity" compact @update:model-value="updateQuantity(item.product.id, $event)"/>
                        <span class="font-semibold text-sm">{{ (parseFloat(item.product.price)* item.quantity).toFixed(2) }}€</span>
                    </div>
                </div>
            </div>

            <!-- Black Footer Section -->
            <div class="bg-black-1 text-white p-4 space-y-3">
                <div class="flex justify-between items-center font-semibold text-lg">
                    <span>Total :</span>
                    <span>{{ total.toFixed(2) }}€</span>
                </div>
                
                <div class="space-y-2">
                    <div class="w-fit max-w-full mx-auto space-y-2">
                        <button
                            type="button"
                            class="w-full px-3 py-2 text-sm font-medium text-beige-light flex items-center justify-start gap-2"
                            @click="clearCart"
                        >
                            <img
                                src="/logos/icon-trash.svg"
                                alt=""
                                class="h-4 w-4 md:h-4 md:w-4"
                            />
                            Vider le panier
                        </button>
                        <NuxtLink
                            to="/cart"
                            class="w-full px-3 py-2 text-sm font-medium text-beige-light flex items-center justify-center gap-2"
                        >
                            <img
                                src="/logos/icon-cart-beige.svg"
                                alt=""
                                class="h-4 w-4 md:h-4 md:w-4"
                            />
                            Voir le détail du panier
                        </NuxtLink>
                    </div>
                     <PurchaseActionButton type="button" class="w-full px-3 py-2 text-sm font-medium bg-green-light rounded">
                        Valider la commande
                    </PurchaseActionButton>
                    
                </div>
            </div>
        </div>
    </aside>
</template>