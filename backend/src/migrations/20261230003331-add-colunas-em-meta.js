'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.addColumn(
        'academia_treino_dia',
        'cor',
        {
          type: Sequelize.STRING(7),
          allowNull: false,
          defaultValue: '#3B82F6',
        },
        { transaction },
      );

      await queryInterface.sequelize.query(
        `UPDATE academia_treino_dia
         SET cor = CASE
           WHEN id = 1 THEN '#3B82F6'
           WHEN id = 2 THEN '#EAB308'
           WHEN id = 3 THEN '#16A34A'
           ELSE '#3B82F6'
         END;`,
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.removeColumn(
        'academia_treino_dia',
        'cor',
        { transaction },
      );
    });
  },
};
