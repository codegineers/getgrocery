"use strict";

module.exports = function(sequelize, DataTypes) {
  const Category = sequelize.define("Category", {
    name: {
      type: DataTypes.STRING
    },
    image: {
      type: DataTypes.STRING
    }
  })

  Category.associate = function(models) {
    Category.hasMany(models.SubCategory)
  }

  return Category
};
