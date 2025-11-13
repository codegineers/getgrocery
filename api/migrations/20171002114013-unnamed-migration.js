'use strict';

module.exports = {
  up: function (queryInterface, Sequelize) {
      queryInterface.addColumn(
      'Categories',
      'image',
      Sequelize.STRING
      )

      queryInterface.addColumn(
      'Items',
      'image',
      Sequelize.STRING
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
