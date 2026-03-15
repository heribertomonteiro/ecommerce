<template>
  <!-- <article class="w-[200px]">
      <h1>{{ product?.product.title }}</h1>
      <p>{{ product?.product.description }}</p>
      <p>Preço: R$ {{ product?.product.price.toFixed(2).replace('.', ',') }}</p>
        <button @click="addItem(product!)">Adicionar ao carrinho</button>
        <button @click="decItem(product!)">Remover do carrinho</button>
    </article> -->

  <div class="shadow-lg rounded-lg p-4 flex justify-center">
    <Card :style="{ width: '100%', minWidth: '200px', maxWidth: '320px' }">
      <template #title>
        <h1>{{ product?.product.title }}</h1>
      </template>
      <template #content class="">
        <img
          src="https://picsum.photos/seed/picsum/200/300"
          alt="aleatoria"
          class="object-cover w-full h-48 mb-4"
        />
        <p>Preço: R$ {{ product?.product.price.toFixed(2).replace('.', ',') }}</p>
      </template>
      <template #footer>
        <div class="flex flex-col gap-2">
          <Button @click="addItem(product)" label="Adicionar ao carrinho" />
          <Button @click="decItem(product)" label="Remover do carrinho" severity="danger" />
        </div>
      </template>
    </Card>
  </div>
</template>

<script lang="ts">
import type { Product } from '@/model/product.model'
import { Card, Button } from 'primevue'
import { defineComponent, type PropType } from 'vue'

export default defineComponent({
  props: {
    product: {
      type: Object as PropType<Product>,
      required: true,
    },
  },

  emits: ['onclick', 'dec-click'],

  methods: {
    addItem(product: Product) {
      this.$emit('onclick', product)
    },

    decItem(product: Product) {
      this.$emit('dec-click', product)
    },
  },
})
</script>
