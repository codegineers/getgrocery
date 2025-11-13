"use strict";

module.exports = function(sequelize, DataTypes) {
  const Order = sequelize.define("Order", {
    status: {
      type: DataTypes.STRING,
      defaultValue: 'pending'
    },
    reason: DataTypes.TEXT,
    deliveryAddress: DataTypes.TEXT
  }
)

  Order.associate = function(models) {
    Order.belongsTo(models.User);
    Order.belongsTo(models.Shop);
    Order.belongsToMany(models.Item, {through: 'OrderItem'});
  }

  return Order
};
