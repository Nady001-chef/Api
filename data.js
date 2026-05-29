const products = [
  {
    id: 1,
    name: "iPhone 45",
    price: 900,
    category: "Phones"
  },
  {
    id: 2,
    name: "HP phone",
    price: 700,
    category: "Computers"
  },
  {
    id: 3,
    name: "Nike Shirt",
    price: 120,
    category: "Fashion"
  },
];

const users = [
  {
    id: 1,
    name: "Daniel"
  }
];

const cart = [{
  id: 2,
  name: "XXX disc",
  price: 700,
  category: "Computers"
},
{
  id: 3,
  name: "Bra",
  price: 120,
  category: "Fashion"
},];

const orders = [{
  id: 2,
  name: "Pant",
  price: 700,
  category: "Computers"
},
{
  id: 3,
  name: "Dildo",
  price: 120,
  category: "Fashion"
},];

module.exports = {
  products,
  users,
  cart,
  orders
};