import Cart from '../src/Realm/queries/cart';
const cart = new Cart();

test('add cart', () => {
  const item = {};
  item.id = '4';
  item.quantity = 5;
  let newCart = cart.create(item, '1', 1);
  // expect(newCart).toBe(true);
})

test('delete cart', () => {
  const item = {};
  item.id='4';
  cart.delete(item, 1);
  // expect(newCart).toBe(true);
})

// test('update cart', () => {
//   const item = {};
//   item.quantity = 7;
//   cart.update(item,UserId);
// })
