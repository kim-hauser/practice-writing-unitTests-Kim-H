const {addItem, removeItem, getTotalItems} = require('../cart.js');

// addItem, positive case; verifies item is added to cart when it doesn't already exist:

describe('addItem', () => {
  it('adds a new item to the cart with the given quantity', () => {
    const cart = [];
    const item = { id: 1, name: 'Apple', price: 1.25 };
    const quantity = 3;

    const result = addItem(cart, item, quantity);

    expect(result).toHaveLength(1);
    expect(result[0]).toEqual({
      id: 1,
      name: 'Apple',
      price: 1.25,
      quantity: 3,
    });
  });
});

// addItem, negative case; item has negative quantity:

  it('decrements quantity when given a negative quantity', () => {
    const cart = [{ id: 1, name: 'Apple', price: 1.25, quantity: 5 }];
    const item = { id: 1, name: 'Apple', price: 1.25 };
    const quantity = -1;

    const result = addItem(cart, item, quantity);

    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(4);
  });

// addItem, edge case; item has quantity of zero:

  it('does not change quantity when quantity is 0', () => {
    const cart = [{ id: 1, name: 'Apple', price: 1.25, quantity: 2 }];
    const item = { id: 1, name: 'Apple', price: 1.25 };
    const quantity = 0;

    const result = addItem(cart, item, quantity);

    expect(result).toHaveLength(1);
    expect(result[0].quantity).toBe(2);
  });

// removeItem, positive case; item is successfully removed.

describe('removeItem', () => {
  it('removes an existing item from the cart', () => {
    const cart = [
      { id: 1, name: 'Apple', quantity: 2 },
      { id: 2, name: 'Banana', quantity: 1 },
    ];
    const itemToRemove = { id: 1 };

    const result = removeItem(cart, itemToRemove);

    expect(result).toHaveLength(1);
    expect(result).toEqual([
      { id: 2, name: 'Banana', quantity: 1 },
    ]);
  });

  // removeItem, negative case; tries to remove item that isn't there:

  it('does nothing when attempting to remove an item not in the cart', () => {
    const cart = [
      { id: 1, name: 'Apple', quantity: 2 },
    ];
    const itemToRemove = { id: 99 };

    const result = removeItem(cart, itemToRemove);

    expect(result).toHaveLength(1);
    expect(result).toEqual([
      { id: 1, name: 'Apple', quantity: 2 },
    ]);
  });

// removeItem, edge case; removes last item in cart:

  it('removes the last item from the cart', () => {
    const cart = [
      { id: 1, name: 'Apple', quantity: 2 },
    ];
    const itemToRemove = { id: 1 };

    const result = removeItem(cart, itemToRemove);

    expect(result).toHaveLength(0);
    expect(result).toEqual([]);
  });
});

// getTotalItems, positive: calculates total correctly:

describe('getTotalItems', () => {
  it('calculates the total number of items correctly', () => {
    const cart = [
      { id: 1, name: 'Apple', quantity: 2 },
      { id: 2, name: 'Banana', quantity: 3 },
    ];

    const result = getTotalItems(cart);

    expect(result).toBe(5);
  });

  // getTotalItems, negative: handles empty cart:

  it('returns 0 for an empty cart', () => {
    const cart = [];

    const result = getTotalItems(cart);

    expect(result).toBe(0);
  });

  // getTotalItems, edge: handles large quantity:

  it('calculates total correctly with large quantities', () => {
    const cart = [
      { id: 1, name: 'Apple', quantity: 1000000 },
      { id: 2, name: 'Banana', quantity: 2000000 },
    ];

    const result = getTotalItems(cart);

    expect(result).toBe(3000000);
  })
});