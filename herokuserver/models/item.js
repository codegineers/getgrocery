"use strict";

module.exports = function(sequelize, DataTypes) {
  const Item = sequelize.define("Item", {
    name: {
      type: DataTypes.STRING
    },
    image: {
      type: DataTypes.STRING
    }
  })

  Item.associate = function(models) {
    Item.belongsToMany(models.Shop, {through: 'ShopItem'})
    Item.belongsToMany(models.Order, {through: 'OrderItem'})
    Item.belongsTo(models.SubCategory)
  }

  return Item
};
