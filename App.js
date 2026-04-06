// const products =[{
//     id:1,
//     name:"product1",
//     category:"jtefte",
//     pricce:34,
//     quantity},
//     {
//     id:2,
//     name:"product1",
//     category:"jtefte",
//     pricce:34,
//     quantity},
//     {
//     id:3,
//     name:"product1",
//     category:"jtefte",
//     pricce:34,
//     quantity},
//     {
//     id:4,
//     name:"product1",
//     category:"jtefte",
//     pricce:34,
//     quantity}]


// console.log(products)

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 15000, quantity: 5 },
  { id: 2, name: "Chair", category: "Furniture", price: 800, quantity: 10 },
  { id: 3, name: "Phone", category: "Electronics", price: 9000, quantity: 3 },
  { id: 4, name: "Desk", category: "Furniture", price: 2000, quantity: 2 },
];

const getProductById = (id) => {
  return products.find(product => product.id === id);
};

const getProductsByCategory = (categoryName) => {
  return products.filter(product => product.category === categoryName);
};

const applyDiscount = () => {
  return products.map(product => {
    return product.price > 1000
      ? { ...product, price: product.price * 0.9 }
      : product;
  });
};

const isStockAvailable = (id, requiredQuantity) => {
  const product = getProductById(id);
  if (!product) return false;

  return product.quantity >= requiredQuantity;
};

const calculateTotalValue = () => {
  return products.reduce((total, product) => {
    return total + (product.price * product.quantity);
  }, 0);
};

const product = getProductById(3);
console.log(`Product Found:`, product);

const electronics = getProductsByCategory("Electronics");
console.log(`electronics:`, electronics);

const discountedProducts = applyDiscount();
console.log(`After the discount:`, discountedProducts);

const stockCheck = isStockAvailable(1, 3);
console.log(` Is the quantity available? :  `, stockCheck);

const totalValue = calculateTotalValue();
console.log(`Total inventory value: ${totalValue} EGP`);