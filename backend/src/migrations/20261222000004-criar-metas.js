'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const id = { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true };

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.createTable(
        'meta',
        {
          id,
          tipo_id: Sequelize.INTEGER,
          titulo: { type: Sequelize.STRING(150), allowNull: false },
          descricao: Sequelize.TEXT,
          valor_objetivo: Sequelize.DECIMAL(12, 2),
          meta_progresso: Sequelize.DECIMAL(12, 2),
          data_inicio: Sequelize.DATEONLY,
          data_fim: Sequelize.DATEONLY,
          concluida: Sequelize.BOOLEAN,
        },
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.dropTable('meta', { transaction });
    });
  },
};
