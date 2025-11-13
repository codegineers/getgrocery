import Entity from "../helpers/entity"
import Orders from '../GraphQLSchema/mutations/resolvers/order';
const orders = new Orders();

// const entity = new Entity("Item")

// test("check user number", async () => {
//   orders.checkCustomerMobile("03222107897");
//   // expect(promise.name).toBe(item.name);
// })

//
// test("Add new model", async () => {
//   let item = {
//     name: "Milk",
//     SubCategoryId: 1
//   };
//
//   let promise = await entity.create(item);
//   expect(promise.name).toBe(item.name);
// })
//
// test("Update model", async () => {
//   let item = {
//     name: "Milk",
//     unit: "Litre"
//   }
//
//   let affectedRows = await entity.update(1, item);
//   expect(affectedRows).toBe(1);
// })
//
// test("Delete model", async () => {
//   let affectedRows = await entity.delete(2);
//   expect(affectedRows).toBeDefined();
// })
//
// test("Get All", async () => {
//   let items = await entity.getAll();
//   expect(items.length).toBeGreaterThan(0);
// })
//
// test("Get By Id", async () => {
//   let item = await entity.getById(1);
//   console.log(item);
//   expect(item.id).toBe(1);
// })
