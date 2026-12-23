'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const id = { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true };

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.createTable(
        'despertador',
        {
          id,
          titulo: Sequelize.STRING(150),
          horario: { type: Sequelize.TIME, allowNull: false },
          ativo: Sequelize.BOOLEAN,
          id_dias_semana: Sequelize.STRING,
          vibrar: Sequelize.BOOLEAN,
        },
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.dropTable('despertador', { transaction });
    });
  },
};
