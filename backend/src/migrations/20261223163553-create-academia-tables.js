
'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    // Tipos de treino
    await queryInterface.createTable('academia_tipo_treino', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      nome: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      descricao: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      ativo: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      }
    });

    // Dias de treino
    await queryInterface.createTable('academia_treino_dia', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      nome: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      ativo: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      ordem: {
        type: Sequelize.INTEGER,
        allowNull: false
      }
    });

    // Exercícios
    await queryInterface.createTable('academia_exercicio', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      nome: {
        type: Sequelize.STRING(150),
        allowNull: false
      },
      descricao: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      caminho_gif: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      ativo: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      id_academia_tipo_treino: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'academia_tipo_treino',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      }
    });

    // Relacionamento entre dia de treino e exercício
    await queryInterface.createTable('academia_treino_dia_exercicio', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      id_treino_dia: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'academia_treino_dia',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      id_exercicio: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'academia_exercicio',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      serie: {
        type: Sequelize.INTEGER,
        allowNull: false
      },
      repeticao: {
        type: Sequelize.INTEGER,
        allowNull: false
      }
    });

    // Execução do treino
    await queryInterface.createTable('academia_treino_execucao', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      id_treino_dia: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'academia_treino_dia',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      data: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      realizado: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      }
    });

    // Exercícios executados
    await queryInterface.createTable('academia_treino_execucao_exercicio', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      id_treino_execucao: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'academia_treino_execucao',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      id_treino_dia_exercicio: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'academia_treino_dia_exercicio',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      realizado: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      }
    });

  },

  async down(queryInterface) {

    await queryInterface.dropTable('academia_treino_execucao_exercicio');
    await queryInterface.dropTable('academia_treino_execucao');
    await queryInterface.dropTable('academia_treino_dia_exercicio');
    await queryInterface.dropTable('academia_exercicio');
    await queryInterface.dropTable('academia_treino_dia');
    await queryInterface.dropTable('academia_tipo_treino');

  }
};
