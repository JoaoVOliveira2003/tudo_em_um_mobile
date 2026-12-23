'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const id = { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true };

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.createTable(
        'pecado_tipo',
        {
          id,
          nome: { type: Sequelize.STRING(100), allowNull: false },
          descricao: Sequelize.TEXT,
        },
        { transaction },
      );

      await queryInterface.createTable(
        'pecado_registro',
        {
          id,
          pecado_tipo_id: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: { model: 'pecado_tipo', key: 'id' },
          },
          descricao: Sequelize.TEXT,
          ocorrido_em: Sequelize.DATE,
          registrado_em: Sequelize.DATE,
        },
        { transaction },
      );

      await queryInterface.createTable(
        'virtude_tipo',
        {
          id,
          nome: { type: Sequelize.STRING(100), allowNull: false },
          descricao: Sequelize.TEXT,
        },
        { transaction },
      );

      await queryInterface.createTable(
        'virtude_registro',
        {
          id,
          virtude_tipo_id: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: { model: 'virtude_tipo', key: 'id' },
          },
          descricao: Sequelize.TEXT,
          data_inicio: Sequelize.DATEONLY,
        },
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.dropTable('virtude_registro', { transaction });
      await queryInterface.dropTable('virtude_tipo', { transaction });
      await queryInterface.dropTable('pecado_registro', { transaction });
      await queryInterface.dropTable('pecado_tipo', { transaction });
    });
  },
};
