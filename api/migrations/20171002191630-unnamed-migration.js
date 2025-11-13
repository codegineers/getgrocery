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
        createdAt: {
          type: Sequelize.DATE
        },
        updatedAt: {
          type: Sequelize.DATE
        },
        quantity:{
          type: Sequelize.INTEGER
        },
        status: {
          type: Sequelize.BOOLEAN
        },
        UserId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Users',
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
        createdAt: {
          type: Sequelize.DATE
        },
        updatedAt: {
          type: Sequelize.DATE
        },
        OrderId: {
          type: Sequelize.INTEGER,
          references: {
            model: 'Orders',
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
      });
  },

  down: function (queryInterface, Sequelize) {
    queryInterface.dropTable('OrderItems');
    queryInterface.dropTable('Orders');
  }
};
