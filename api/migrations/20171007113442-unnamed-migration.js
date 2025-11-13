'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
    

  },

  down: function (queryInterface, Sequelize) {
    queryInterface.removeTable('Orders');
    queryInterface.removeTable('OrderItems');
  }
};
