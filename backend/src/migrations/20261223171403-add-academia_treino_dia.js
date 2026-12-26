"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("academia_treino_dia", [
      { nome: "Treino 1 - Peito, Ombro e Tríceps", ordem: 1, ativo: true },
      { nome: "Treino 2 -Costas e Bíceps", ordem: 2, ativo: true },
      { nome: "Treino 3 -Pernas e Abdominal", ordem: 3, ativo: true },
    ]);

    await queryInterface.bulkInsert("academia_treino_dia_exercicio", [
      // Treino 1
      { id_treino_dia: 1, id_exercicio: 1, serie: 4, repeticao: 10 },
      { id_treino_dia: 1, id_exercicio: 2, serie: 3, repeticao: 12 },
      { id_treino_dia: 1, id_exercicio: 3, serie: 3, repeticao: 12 },
      { id_treino_dia: 1, id_exercicio: 4, serie: 3, repeticao: 15 },
      { id_treino_dia: 1, id_exercicio: 5, serie: 2, repeticao: 12 },
      { id_treino_dia: 1, id_exercicio: 6, serie: 3, repeticao: 12 },
      { id_treino_dia: 1, id_exercicio: 7, serie: 3, repeticao: 12 },
      // Treino 2
      { id_treino_dia: 2, id_exercicio: 8, serie: 3, repeticao: 10 },
      { id_treino_dia: 2, id_exercicio: 9, serie: 3, repeticao: 10 },
      { id_treino_dia: 2, id_exercicio: 10, serie: 3, repeticao: 10 },
      { id_treino_dia: 2, id_exercicio: 11, serie: 3, repeticao: 12 },
      { id_treino_dia: 2, id_exercicio: 12, serie: 3, repeticao: 12 },
      { id_treino_dia: 2, id_exercicio: 13, serie: 3, repeticao: 12 },
      // Treino 3
      { id_treino_dia: 3, id_exercicio: 14, serie: 4, repeticao: 10 },
      { id_treino_dia: 3, id_exercicio: 15, serie: 3, repeticao: 12 },
      { id_treino_dia: 3, id_exercicio: 16, serie: 3, repeticao: 15 },
      { id_treino_dia: 3, id_exercicio: 17, serie: 3, repeticao: 12 },
      { id_treino_dia: 3, id_exercicio: 18, serie: 3, repeticao: 12 },
    ]);
  },

  async down(queryInterface) {
    // apaga tudo das duas tabelas
    await queryInterface.bulkDelete("academia_treino_dia_exercicio", null);
    await queryInterface.bulkDelete("academia_treino_dia", null);
  },
};
