import { AcademiaTipoTreinoSchema } from "./academia-tipo-treino-schema";
import { AcademiaTreinoDiaSchema } from "./academia-treino-dia-schema";
import { AcademiaExercicioSchema } from "./academia-exercicio-schema";
import { AcademiaTreinoDiaExercicioSchema } from "./academia-treino-dia-exercicio-schema";
import { AcademiaTreinoExecucaoSchema } from "./academia-treino-execucao-schema";
import { AcademiaTreinoExecucaoExercicioSchema } from "./academia-treino-execucao-exercicio-schema";

// ===== 1:N =====

// academia_tipo_treino 1:N academia_exercicio
AcademiaTipoTreinoSchema.hasMany(AcademiaExercicioSchema, { foreignKey: "id_academia_tipo_treino" });
AcademiaExercicioSchema.belongsTo(AcademiaTipoTreinoSchema, { foreignKey: "id_academia_tipo_treino" });

// academia_treino_dia 1:N academia_treino_dia_exercicio
AcademiaTreinoDiaSchema.hasMany(AcademiaTreinoDiaExercicioSchema, { foreignKey: "id_treino_dia" });
AcademiaTreinoDiaExercicioSchema.belongsTo(AcademiaTreinoDiaSchema, { foreignKey: "id_treino_dia" });

// academia_exercicio 1:N academia_treino_dia_exercicio
AcademiaExercicioSchema.hasMany(AcademiaTreinoDiaExercicioSchema, { foreignKey: "id_exercicio" });
AcademiaTreinoDiaExercicioSchema.belongsTo(AcademiaExercicioSchema, { foreignKey: "id_exercicio" });

// academia_treino_dia 1:N academia_treino_execucao
AcademiaTreinoDiaSchema.hasMany(AcademiaTreinoExecucaoSchema, { foreignKey: "id_treino_dia" });
AcademiaTreinoExecucaoSchema.belongsTo(AcademiaTreinoDiaSchema, { foreignKey: "id_treino_dia" });

// academia_treino_execucao 1:N academia_treino_execucao_exercicio
AcademiaTreinoExecucaoSchema.hasMany(AcademiaTreinoExecucaoExercicioSchema, { foreignKey: "id_treino_execucao" });
AcademiaTreinoExecucaoExercicioSchema.belongsTo(AcademiaTreinoExecucaoSchema, { foreignKey: "id_treino_execucao" });

// academia_treino_dia_exercicio 1:N academia_treino_execucao_exercicio
AcademiaTreinoDiaExercicioSchema.hasMany(AcademiaTreinoExecucaoExercicioSchema, { foreignKey: "id_treino_dia_exercicio" });
AcademiaTreinoExecucaoExercicioSchema.belongsTo(AcademiaTreinoDiaExercicioSchema, { foreignKey: "id_treino_dia_exercicio" });
