'use strict';
module.exports = function(sequelize, DataTypes) {
  const ShopItem = sequelize.define('ShopItem', {
    ShopId: DataTypes.INTEGER,
    ItemId: DataTypes.INTEGER,
    price: DataTypes.FLOAT,
    vendorItemId: DataTypes.INTEGER,
    barCode: DataTypes.STRING
  });

  return ShopItem;
};
