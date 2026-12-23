'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const id = { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true };

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.createTable(
        'academia_treino',
        {
          id,
          nome: { type: Sequelize.STRING(150), allowNull: false },
          descricao: Sequelize.TEXT,
          ativo: Sequelize.BOOLEAN,
          criado_em: Sequelize.DATE,
        },
        { transaction },
      );

      await queryInterface.createTable(
        'academia_exercicio',
        {
          id,
          nome: { type: Sequelize.STRING(150), allowNull: false },
          descricao: Sequelize.TEXT,
          id_tipo_treino: {
            type: Sequelize.INTEGER,
            references: { model: 'academia_treino', key: 'id' },
          },
        },
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.dropTable('academia_exercicio', { transaction });
      await queryInterface.dropTable('academia_treino', { transaction });
    });
  },
};
