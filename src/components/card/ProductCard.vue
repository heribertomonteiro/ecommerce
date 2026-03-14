<template>
    <article>
      <h1>{{ product?.product.title }}</h1>
      <p>{{ product?.product.description }}</p>
      <p>Preço: R$ {{ product?.product.price.toFixed(2).replace('.', ',') }}</p>
        <button @click="addItem(product!)">Adicionar ao carrinho</button>
        <button @click="decItem(product!)">Remover do carrinho</button>
    </article>
</template>

<script lang="ts">
import type { Product } from '@/model/product.model';
import { defineComponent, type PropType } from 'vue';

    export default defineComponent({
        props: {
            product: {
                type: Object as PropType<Product>,
            }
        },

        emits: ['onclick', 'dec-click'],

        methods: {
            addItem(product: Product) {
                this.$emit('onclick', product);
            },

            decItem(product: Product) {
                this.$emit('dec-click', product);
            }
        }
    });
</script>