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
    mobile:{
      type: DataTypes.STRING
    }
  })

  Shop.associate = function(models) {
    Shop.belongsToMany(models.Item, {through: 'ShopItem'})
  }

  return Shop
};
