'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
    queryInterface.createTable(
      'Carts',
      {
        id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true
        },
        createdAt: {
          type: Sequelize.DATE
        },
        updatedAt: {
          type: Sequelize.DATE
        },
        quantity: {
          type: Sequelize.INTEGER
        },
        UserId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Users',
            key: 'id'
          }
        },
        name: {
          type: Sequelize.STRING
        },
        price: {
          type: Sequelize.FLOAT
        },
        ItemId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Items',
            key: 'id'
          }
        },
        ShopId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Shops',
            key: 'id'
          }
        }
      });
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
