'use strict';
module.exports = function(sequelize, DataTypes) {
  const ShopItem = sequelize.define('ShopItem', {
    ShopId: DataTypes.INTEGER,
    ItemId: DataTypes.INTEGER,
    price: DataTypes.FLOAT,
  });

  return ShopItem;
};
