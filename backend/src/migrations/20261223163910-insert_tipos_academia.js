"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert("academia_tipo_treino", [
      { id: 1, nome: "Pernas", ativo: true },
      { id: 2, nome: "Costas", ativo: true },
      { id: 3, nome: "Bíceps", ativo: true },
      { id: 4, nome: "Peitoral", ativo: true },
      { id: 5, nome: "Ombro", ativo: true },
      { id: 6, nome: "Tríceps", ativo: true },
    ]);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("academia_tipo_treino", {
      id: [1, 2, 3, 4, 5, 6],
    });
  },
};
