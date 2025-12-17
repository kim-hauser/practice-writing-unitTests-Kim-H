// Adds item to cart
function addItem(cart, item, quantity) {
  const existingItemIndex = cart.findIndex(cartItem => cartItem.id === item.id);
  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({ ...item, quantity });
  }
  return cart;          
}     

//Removes item from cart
function removeItem(cart, item) {
  const index = cart.findIndex(cartItem => cartItem.id === item.id);

  if (index > -1) {
    cart.splice(index, 1);
  }

  return cart;
}

//Returns the total number of items in the cart
function getTotalItems(cart) {
  return cart.reduce((total, item) => {
    return total + item.quantity;
  }, 0);
}


// Export:
module.exports = {
    addItem,
    removeItem,
    getTotalItems
};
