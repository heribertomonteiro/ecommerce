import type { Product } from "./product.model";

interface CartItem {
    product: Product;
    quantity: number;
}

export class Cart {
    constructor(
        public list: CartItem[] =  [],
        public total: number = 0,
    ) {}

    addItem(product: Product) {
        const existItem = this.list.some((item) => item.product.product.title === product.product.title);
        if(existItem){
          this.list.map((item) => {
            if(item.product.product.title === product.product.title){
              return {
                product: item.product,
                quantity: item.quantity += 1
              }
            }
          })
          this.total += product.product.price;
        } else {
          this.list.push({product, quantity: 1});
          this.total += product.product.price;
        }
    }

    decItem(product: Product) {
        const existItem = this.list.some((item) => item.product.product.title === product.product.title);
        if(existItem){
          this.list.map((item) => {
            if(item.product.product.title === product.product.title){
                if(item.quantity > 0){
                    return {
                        product: item.product,
                        total: this.total -= product.product.price,
                        quantity: item.quantity -= 1
                    }
                } else {
                    this.list = this.list.filter((item) => item.product.product.title !== product.product.title);
                }
            }
         })
        }
    }
}