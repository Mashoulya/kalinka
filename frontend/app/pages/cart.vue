<script setup lang="ts">
import { ref, computed } from "vue"

const cartItems = ref([])
const isCartEmpty = computed(() => cartItems.value.length === 0)
</script>

<template>
    <section class="relative overflow-x-clip min-h-[70vh] py-10">
        <h1 class="text-center text-3xl text-red-light font-bold md:text-5xl">Panier</h1>
        <div class="mx-24">
            <nav aria-label="fil d'ariane">
                <ol class="flex font-medium">
                    <li>
                        <NuxtLink to="/">Accueil</NuxtLink>
                        <span class="mx-2" aria-hidden="true">&gt;</span>
                    </li>
                    <li>
                        <NuxtLink to="/shop">Boutique</NuxtLink>
                        <span class="mx-2" aria-hidden="true">&gt;</span>
                    </li>
                    <li class="text-red-light">
                        <NuxtLink to="/cart">Panier</NuxtLink>
                    </li>
                </ol>
            </nav>
        </div>
        
        <div class="relative mt-10 min-h-[55vh] py-6">
            <div v-if="cartItems.length === 0" class="relative z-10 mx-6 md:mx-24 flex flex-col items-center justify-center text-center py-16 px-6 rounded-2xl border border-gray-200 bg-white/80">
                <h2 class="text-xl md:text-2xl font-bold text-gray-900">
                    Votre panier est actuellement vide
                </h2>
                <p class="mt-2 max-w-md text-gray-500">
                Découvrez nos spécialités et préparez votre prochaine commande Click &amp; Collect.
                </p>
                
                <NuxtLink to="/shop" class="mt-7 inline-flex items-center justify-center rounded-full bg-[#3d5a45] px-8 py-3 font-medium text-white transition hover:opacity-90">
                    Découvrir la boutique
                </NuxtLink>
            </div>
            
            <img src="/logos/red-flower.svg" alt="flower" aria-hidden="true" class="pointer-events-none select-none absolute top-0 left-4 w-12 md:left-12 md:w-20"/>
            <img src="/logos/orange-flower.svg" alt="flower" aria-hidden="true" class="pointer-events-none select-none absolute bottom-4 right-4 w-14 md:right-12 md:w-24"/>
        </div>
    </section>
</template>

<style>
</style>