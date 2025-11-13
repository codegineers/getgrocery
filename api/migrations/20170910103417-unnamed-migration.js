'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
    queryInterface.removeColumn({
      tableName: 'Items',
      schema: 'public'
    }, 'unit');
  },

  down: function (queryInterface, Sequelize) {
    queryInterface.removeColumn({
      tableName: 'Item',
      schema: 'public'
    }, 'unit');
    }
};
