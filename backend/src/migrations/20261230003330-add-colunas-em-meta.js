'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.addColumn(
        'meta',
        'id_meta_pai',
        {
          type: Sequelize.INTEGER,
          allowNull: true,
          references: {
            model: 'meta',
            key: 'id',
          },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL',
        },
        { transaction },
      );

      await queryInterface.addColumn(
        'meta',
        'periodicidade_id',
        {
          type: Sequelize.INTEGER,
          allowNull: false,
          defaultValue: 4,
        },
        { transaction },
      );
    });
  },

  async down(queryInterface) {
    await queryInterface.sequelize.transaction(async (transaction) => {
      await queryInterface.removeColumn(
        'meta',
        'periodicidade_id',
        { transaction },
      );

      await queryInterface.removeColumn(
        'meta',
        'id_meta_pai',
        { transaction },
      );
    });
  },
};
