'use strict';
module.exports = function(sequelize, DataTypes) {
  const OrderItem = sequelize.define('OrderItem', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    quantity: DataTypes.INTEGER,
    price: DataTypes.FLOAT,
    name: DataTypes.STRING,
    OrderId: DataTypes.INTEGER,
    ItemId: DataTypes.INTEGER,
  });

  return OrderItem;
};
