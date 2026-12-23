'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const id = { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true };

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.createTable(
        'calendario_recorrencia',
        {
          id,
          tipo: { type: Sequelize.STRING(30), allowNull: false },
          intervalo: Sequelize.INTEGER,
          data_fim: Sequelize.DATEONLY,
        },
        { transaction },
      );

      await queryInterface.createTable(
        'calendario_evento',
        {
          id,
          titulo: { type: Sequelize.STRING(150), allowNull: false },
          descricao: Sequelize.TEXT,
          data_inicio: { type: Sequelize.DATE, allowNull: false },
          data_fim: Sequelize.DATE,
          dia_inteiro: Sequelize.BOOLEAN,
          recorrencia_id: {
            type: Sequelize.INTEGER,
            references: { model: 'calendario_recorrencia', key: 'id' },
          },
          criado_em: Sequelize.DATE,
        },
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.dropTable('calendario_evento', { transaction });
      await queryInterface.dropTable('calendario_recorrencia', { transaction });
    });
  },
};
