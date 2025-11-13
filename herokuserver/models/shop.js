"use strict";

module.exports = function(sequelize, DataTypes) {
  const Shop = sequelize.define("Shop", {
    name: {
      type: DataTypes.STRING
    },
    rating: {
      type: DataTypes.INTEGER
    },
    location: {
      type: DataTypes.STRING
    },
    mobile: {
      type: DataTypes.STRING
    },
    image: {
      type: DataTypes.STRING
    },
    status: {
      type: DataTypes.BOOLEAN
    },
    minOrder: {
      type: DataTypes.INTEGER
    },
    deliveryTime: {
      type: DataTypes.STRING
    },
    apiKey: {
      type: DataTypes.UUID
    },
    notificationId: {
      type: DataTypes.TEXT
    }
  })

  Shop.associate = function(models) {
    Shop.belongsToMany(models.Item, {through: 'ShopItem'})
  }

  return Shop
};
