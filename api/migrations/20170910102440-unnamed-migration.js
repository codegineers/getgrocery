'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
  },

  down: function (queryInterface, Sequelize) {
    queryInterface.removeColumn('Items', 'unit')
  }
};
