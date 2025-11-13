"use strict";

module.exports = function(sequelize, DataTypes) {
  const VendorSubCategory = sequelize.define("VendorSubCategory", {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    vendorSubCategoryId: DataTypes.STRING
  })

  VendorSubCategory.associate = function(models) {
    VendorSubCategory.belongsTo(models.Shop)
    VendorSubCategory.belongsTo(models.SubCategory)
  }

  return VendorSubCategory
};
