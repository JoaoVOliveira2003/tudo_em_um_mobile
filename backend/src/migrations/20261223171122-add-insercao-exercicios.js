"use strict";

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("academia_exercicio", [
      { nome: "Supino reto com barra", id_academia_tipo_treino: 4, ativo: true },
      { nome: "Supino inclinado com halteres", id_academia_tipo_treino: 4, ativo: true },
      { nome: "Crucifixo inclinado", id_academia_tipo_treino: 4, ativo: true },
      { nome: "Elevação lateral", id_academia_tipo_treino: 5, ativo: true },
      { nome: "Desenvolvimento com barra", id_academia_tipo_treino: 5, ativo: true },
      { nome: "Tríceps polia", id_academia_tipo_treino: 6, ativo: true },
      { nome: "Tríceps francês", id_academia_tipo_treino: 6, ativo: true },
      { nome: "Remada curvada", id_academia_tipo_treino: 2, ativo: true },
      { nome: "Puxada frente", id_academia_tipo_treino: 2, ativo: true },
      { nome: "Remada com triângulo", id_academia_tipo_treino: 2, ativo: true },
      { nome: "Rosca direta com barra", id_academia_tipo_treino: 3, ativo: true },
      { nome: "Rosca alternada com halteres", id_academia_tipo_treino: 3, ativo: true },
      { nome: "Rosca inversa com barra", id_academia_tipo_treino: 3, ativo: true },
      { nome: "Agachamento livre", id_academia_tipo_treino: 1, ativo: true },
      { nome: "Leg press", id_academia_tipo_treino: 1, ativo: true },
      { nome: "Cadeira extensora", id_academia_tipo_treino: 1, ativo: true },
      { nome: "Mesa flexora", id_academia_tipo_treino: 1, ativo: true },
      { nome: "Stiff com halteres", id_academia_tipo_treino: 1, ativo: true },
    ]);
  },

  async down(queryInterface) {
    // apaga todos os exercícios da tabela
    await queryInterface.bulkDelete("academia_exercicio", null);
  },
};
