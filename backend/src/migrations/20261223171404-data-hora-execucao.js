'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.sequelize.query(
        `ALTER TABLE academia_treino_execucao
         ALTER COLUMN data TYPE TIMESTAMPTZ
         USING data::timestamp AT TIME ZONE 'America/Sao_Paulo';`,
        { transaction },
      );

      await queryInterface.addColumn(
        'academia_treino_execucao_exercicio',
        'data',
        { type: Sequelize.DATE, allowNull: true },
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.removeColumn(
        'academia_treino_execucao_exercicio',
        'data',
        { transaction },
      );

      await queryInterface.sequelize.query(
        `ALTER TABLE academia_treino_execucao
         ALTER COLUMN data TYPE DATE
         USING (data AT TIME ZONE 'America/Sao_Paulo')::date;`,
        { transaction },
      );
    });
  },
};
