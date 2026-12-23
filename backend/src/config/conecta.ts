import { Sequelize } from "sequelize";
import "pg";

const producao = process.env.VERCEL_ENV === "production";

export const conecta = producao
  ? new Sequelize(process.env.DATABASE_URL_NEON!, {
      dialect: "postgres",
      logging: false,
      dialectOptions: {
        ssl: {
          require: true,
          rejectUnauthorized: true,
        },
      },
    })
  : new Sequelize(
      process.env.DB_NAME || "tudo_mobile",
      process.env.DB_USER || "postgres",
      process.env.DB_PASS || "1234",
      {
        host: process.env.DB_HOST || "localhost",
        port: Number(process.env.DB_PORT) || 5432,
        dialect: "postgres",
        logging: false,
      }
    );
