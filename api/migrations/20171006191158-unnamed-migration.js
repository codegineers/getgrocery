'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
    queryInterface.createTable(
      'ShopItems',
      {
        id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true
        },
        price: {
          type: Sequelize.FLOAT
        },
        createdAt: {
          type: Sequelize.DATE
        },
        updatedAt: {
          type: Sequelize.DATE
        },
        ShopId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Shops',
            key: 'id'
          }
        },
        ItemId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Items',
            key: 'id'
          }
        }
      }
    )
  },

  down: function (queryInterface, Sequelize) {
    queryInterface.dropTable('ShopItems')
  }
};
