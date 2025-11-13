"use strict";

module.exports = function(sequelize, DataTypes) {
  const SubCategory = sequelize.define("SubCategory", {
    name: {
      type: DataTypes.STRING
    }
  })

  SubCategory.associate = function(models) {
    SubCategory.belongsTo(models.Category)
    SubCategory.hasMany(models.Item)
    SubCategory.hasMany(models.VendorSubCategory)
  }

  return SubCategory
};
