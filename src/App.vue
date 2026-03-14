<script lang="ts">
import { Product } from './model/product.model';
import { Category } from './model/category.model';
import ProductCard from './components/card/ProductCard.vue';
import { Cart } from './model/cart.model';

  export default {
    data() {

      const categorys: [Category] = [new Category({ id: 1, name: 'Instrumentos Musicais' })];

      return {

        cart: new Cart(),

        products: [
          new Product({ id: 1, title: 'Violão', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.', price: 1 }, 0, categorys[0]),
          new Product({ id: 2, title: 'Violão2', description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, doloremque.', price: 20 }, 0, categorys[0]),
        ]
      };
    },

    methods: {

      addItem(product: Product) {
        this.cart.addItem(product);
      },

      decItem(product: Product) {
        this.cart.decItem(product);
      }
    },

    components: {ProductCard},
  };
</script>

<template>
  <main>
    <article>
      <div v-for="product in products">
        <ProductCard :product="product" @onclick="addItem" @dec-click="decItem"/>
      </div>
    </article>

    <div>
      <h1>Carrinho</h1>
      <div v-for="item in cart.list">
        <h3>{{ item.product.product.title }}</h3>
        <p>Quantidade: {{ item.quantity }}</p>
      </div>
      <p>Total: R$ {{ cart.total }}</p>
    </div>
  </main>
</template>

<style></style>

