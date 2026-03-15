<script lang="ts">
import { Product } from './model/product.model'
import { Category } from './model/category.model'
import { Cart } from './model/cart.model'

import ProductCard from './components/card/ProductCard.vue'
import CartCard from './components/card/CartCard.vue'

export default {
  data() {
    const categorys: [Category] = [new Category({ id: 1, name: 'Instrumentos Musicais' })]

    return {
      cart: new Cart(),

      products: [
        new Product(
          {
            id: 1,
            title: 'Violão',
            description:
              'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.',
            price: 1,
          },
          0,
          categorys[0],
        ),
        new Product(
          {
            id: 2,
            title: 'Violão2',
            description:
              'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.',
            price: 20,
          },
          0,
          categorys[0],
        ),
      ],
    }
  },

  methods: {
    addItem(product: Product) {
      this.cart.addItem(product)
    },

    decItem(product: Product) {
      this.cart.decItem(product)
    },

    toggleDarkMode() {
    document.documentElement.classList.toggle('my-app-dark');
    }
  },

  components: { ProductCard, CartCard },
}
</script>

<template>
  <main>
    <div class="p-4 flex justify-end">
        <Button label="Tema" icon="pi pi-moon" severity="contrast" size="small" rounded aria-label="Alternar tema" @click="toggleDarkMode"/>
    </div>
    <article>
      <section class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4">
        <div v-for="product in products">
          <ProductCard :product="product" @onclick="addItem" @dec-click="decItem" />
        </div>
      </section>
    </article>
    <Divider />
    <div class="p-4 felx justify-items-center">
      <h1 class="text-2xl font-bold mb-2">Carrinho</h1>
      
      <Card v-if="cart.list.length === 0" class="max-w-md mx-auto mb-5">
        <template #title>Carrinho vazio</template>
        <template #content>
          <p>Adicione produtos para vê-los aqui.</p>
        </template>
      </Card>

      <div v-else class="flex flex-wrap flex-col gap-4 justify-center">
        <div v-for="item in cart.list" :key="item.product.product.id">
          <CartCard :item="item" :cart="cart" @dec-click="decItem" @add-click="addItem" />
        </div>
        <p class="text-lg font-bold text-center">Total: R$ {{ cart.total }}</p>
      </div>
    </div>
  </main>
</template>

<style></style>
