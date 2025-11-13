'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
    queryInterface.createTable(
      'PopularMartData',
      {
        id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true
        },
        AddedOn: Sequelize.DATE,
        ModifiedOn: Sequelize.DATE,
        ItemID: Sequelize.INTEGER,
        Category1ID: Sequelize.INTEGER,
        Category2ID: Sequelize.INTEGER,
        Category1DESC: Sequelize.STRING,
        Category2DESC: Sequelize.STRING,
        Item: Sequelize.STRING,
        NewItemName: Sequelize.STRING,
        Price: Sequelize.INTEGER,
        DiscountAmount: Sequelize.INTEGER,
        DiscountPercentage: Sequelize.INTEGER,
        Barcode: Sequelize.STRING,
        DiscountedPrice: Sequelize.INTEGER
      }
    )
  },

  down: function (queryInterface, Sequelize) {
    /*
      Add reverting commands here.
      Return a promise to correctly handle asynchronicity.

      Example:
      return queryInterface.dropTable('users');
    */
  }
};
