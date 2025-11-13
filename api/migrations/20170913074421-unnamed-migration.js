'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
    queryInterface.createTable(
      'ShopItems',
      {
        price: {
          type: Sequelize.FLOAT
        }
      }
    )
  },

  down: function (queryInterface, Sequelize) {
    queryInterface.dropTable('ShopItems')
  }
};
