'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const id = { type: Sequelize.INTEGER, primaryKey: true, autoIncrement: true };

    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.createTable(
        'financeiro_conexao',
        {
          id,
          pluggy_item_id: { type: Sequelize.UUID, allowNull: false, unique: true },
          instituicao: { type: Sequelize.STRING(100), allowNull: false },
          status: { type: Sequelize.STRING(30), allowNull: false },
          consentimento_expira_em: Sequelize.DATE,
          ultima_sincronizacao_em: Sequelize.DATE,
        },
        { transaction },
      );

      await queryInterface.createTable(
        'financeiro_conta',
        {
          id,
          conexao_id: {
            type: Sequelize.INTEGER,
            references: { model: 'financeiro_conexao', key: 'id' },
          },
          pluggy_conta_id: { type: Sequelize.UUID, unique: true },
          nome: { type: Sequelize.STRING(100), allowNull: false },
          tipo: Sequelize.STRING(50),
          saldo_inicial: Sequelize.DECIMAL(12, 2),
          saldo_atual: Sequelize.DECIMAL(12, 2),
          ativo: Sequelize.BOOLEAN,
        },
        { transaction },
      );

      await queryInterface.createTable(
        'financeiro_categoria',
        {
          id,
          nome: { type: Sequelize.STRING(100), allowNull: false },
          tipo: { type: Sequelize.STRING(20), allowNull: false },
        },
        { transaction },
      );

      await queryInterface.createTable(
        'financeiro_movimentacao',
        {
          id,
          conta_id: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: { model: 'financeiro_conta', key: 'id' },
          },
          categoria_id: {
            type: Sequelize.INTEGER,
            references: { model: 'financeiro_categoria', key: 'id' },
            onDelete: 'SET NULL',
          },
          pluggy_transacao_id: { type: Sequelize.UUID, unique: true },
          provider_id: Sequelize.STRING(255),
          descricao: Sequelize.STRING(255),
          tipo: { type: Sequelize.STRING(20), allowNull: false },
          status: Sequelize.STRING(20),
          valor: { type: Sequelize.DECIMAL(12, 2), allowNull: false },
          data_movimentacao: Sequelize.DATE,
          estabelecimento_nome: Sequelize.STRING(150),
          estabelecimento_cnpj: Sequelize.STRING(18),
          dados_originais: Sequelize.JSONB,
          observacao: Sequelize.TEXT,
        },
        { transaction },
      );

      await queryInterface.addIndex('financeiro_movimentacao', ['conta_id', 'data_movimentacao'], { transaction });

      await queryInterface.addIndex('financeiro_movimentacao', ['conta_id', 'provider_id'], { transaction });

      await queryInterface.createTable(
        'financeiro_movimentacao_parcela',
        {
          id,
          movimentacao_id: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: { model: 'financeiro_movimentacao', key: 'id' },
          },
          numero_parcela: { type: Sequelize.INTEGER, allowNull: false },
          valor: { type: Sequelize.DECIMAL(12, 2), allowNull: false },
          data_vencimento: Sequelize.DATEONLY,
          data_pagamento: Sequelize.DATEONLY,
          paga: Sequelize.BOOLEAN,
        },
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.dropTable('financeiro_movimentacao_parcela', { transaction });
      await queryInterface.dropTable('financeiro_movimentacao', { transaction });
      await queryInterface.dropTable('financeiro_categoria', { transaction });
      await queryInterface.dropTable('financeiro_conta', { transaction });
      await queryInterface.dropTable('financeiro_conexao', { transaction });
    });
  },
};
