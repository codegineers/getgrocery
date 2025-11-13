'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
    queryInterface.createTable(
      'Orders',
      {
        id: {
          type: Sequelize.INTEGER,
          primaryKey: true,
          autoIncrement: true
        },
        status: {
          type: Sequelize.BOOLEAN,
          defaultValue: false
        },
        UserId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Users',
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

      queryInterface.createTable(
        'OrderItems',
        {
          id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true
          },
          accepted: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
          },
          delivered: {
            type: Sequelize.BOOLEAN,
            defaultValue: false
          },
          message: {
            type: Sequelize.STRING
          },
          quantity: {
            type: Sequelize.INTEGER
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
          OrderId: {
            type: Sequelize.INTEGER,
            references: {
              model: 'Orders',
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
