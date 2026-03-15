<template>
  <div
    class="flex flex-col sm:flex-row sm:items-center p-4 gap-4 border-t border-surface-200 dark:border-surface-700 w-full"
  >
    <div class="md:w-40">
      <img class="block mx-auto rounded w-full" src="https://picsum.photos/seed/picsum/200/150" :alt="item.product.product.title"/>
    </div>
    <div class="flex flex-col justify-between flex-1 gap-4">
      <div>
        <span class="font-medium text-surface-500 dark:text-surface-400 text-sm">{{
          item.product.category?.category?.name
        }}</span>
        <div class="text-lg font-medium mt-2">{{ item.product.product.title }}</div>
        <p class="text-sm text-surface-500 mt-2">{{ item.product.product.description }}</p>
      </div>
      <div class="flex items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <InputNumber v-model="localQty" showButtons buttonLayout="horizontal" :min="0" :max="99" @update:modelValue="onQtyUpdate" size="small" style="width: 6rem" :inputStyle="{ width: '2rem', textAlign: 'center' }" >
            <template #incrementicon>
              <span class="pi pi-plus" />
            </template>
            <template #decrementicon>
              <span class="pi pi-minus" />
            </template>
          </InputNumber>
        </div>
        <div class="text-xl font-semibold">R$ {{ item.product.product.price }}</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import type { Cart, CartItem } from '@/model/cart.model'
import type { ICategory } from '@/model/category.model'
import type { Product } from '@/model/product.model'
import Button from 'primevue/button'
import InputNumber from 'primevue/inputnumber'
import { defineComponent, type PropType } from 'vue'
export default defineComponent({
  props: {
    item: {
      type: Object as PropType<CartItem>,
      required: true,
    },

    category: {
      type: Object as PropType<ICategory>,
      required: false,
    },
  },

  emits: ['dec-click', 'add-click'],
  components: { Button, InputNumber },
  data() {
    return {
      localQty: this.item.quantity ?? 0,
      prevQty: this.item.quantity ?? 0,
    } as { localQty: number; prevQty: number }
  },
  watch: {
    'item.quantity'(newQty: number) {
      const nextQty = newQty ?? 0
      this.localQty = nextQty
      this.prevQty = nextQty
    },
  },
  methods: {
    decItem(product: Product) {
      this.$emit('dec-click', product)
    },
    onQtyUpdate(newVal: number) {
      const diff = (newVal ?? 0) - (this.prevQty ?? 0)
      if (diff > 0) {
        for (let i = 0; i < diff; i++) this.$emit('add-click', this.item.product)
      } else if (diff < 0) {
        for (let i = 0; i < Math.abs(diff); i++) this.$emit('dec-click', this.item.product)
      }
      this.prevQty = newVal ?? 0
    },
  },
})
</script>
