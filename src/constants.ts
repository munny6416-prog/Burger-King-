import { Product } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'whopper-classic',
    name: 'Whopper Classic',
    description: 'The legendary flame-grilled beef patty topped with juicy tomatoes, fresh lettuce, creamy mayonnaise, ketchup, crunchy pickles, and sliced white onions on a soft sesame seed bun.',
    price: 199,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1000',
    category: 'burgers',
    isFeatured: true,
    stock: 100
  },
  {
    id: 'double-whopper',
    name: 'Double Whopper',
    description: 'Two flame-grilled beef patties, topped with juicy tomatoes, fresh lettuce, creamy mayonnaise, ketchup, crunchy pickles, and sliced white onions on a soft sesame seed bun.',
    price: 299,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=1000',
    category: 'burgers',
    isFeatured: true,
    stock: 50
  },
  {
    id: 'cheese-burger',
    name: 'Cheeseburger',
    description: 'A flame-grilled beef patty topped with a layer of melted American cheese, crunchy pickles, yellow mustard, and ketchup on a toasted sesame seed bun.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1000',
    category: 'burgers',
    stock: 200
  },
  {
    id: 'french-fries',
    name: 'French Fries',
    description: 'Our signature thick-cut salted French fries are golden on the outside and fluffy on the inside.',
    price: 99,
    image: 'https://images.unsplash.com/photo-1630384066252-42993d582903?auto=format&fit=crop&q=80&w=1000',
    category: 'sides',
    stock: 500
  },
  {
    id: 'onion-rings',
    name: 'Onion Rings',
    description: 'Crunchy, golden-brown onion rings served hot and fresh.',
    price: 129,
    image: 'https://images.unsplash.com/photo-1639024471283-035188835118?auto=format&fit=crop&q=80&w=1000',
    category: 'sides',
    stock: 300
  },
  {
    id: 'coca-cola',
    name: 'Coca Cola',
    description: 'Refreshing ice-cold Coca Cola.',
    price: 59,
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=1000',
    category: 'drinks',
    stock: 1000
  },
  {
    id: 'chocolate-shake',
    name: 'Chocolate Shake',
    description: 'Creamy chocolate milkshake topped with whipped cream.',
    price: 149,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=1000',
    category: 'drinks',
    stock: 150
  }
];
