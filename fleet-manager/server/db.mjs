// SQL Server connection pool using the default mssql driver (tedious) with
// SQL Server authentication. Credentials come from .env.
import sql from "mssql";

const {
  DB_SERVER = "localhost\\SQLEXPRESS",
  DB_PORT,
  DB_NAME = "fleetmanager",
  DB_USER,
  DB_PASSWORD,
  DB_ENCRYPT = "true",
  DB_TRUST_SERVER_CERTIFICATE = "true",
} = process.env;

// "host\INSTANCE" -> host + instance name. tedious can't use an instance name
// and a port together, so DB_PORT (if set) takes precedence over the instance.
const [server, instanceName] = DB_SERVER.split("\\");

const config = {
  server,
  database: DB_NAME,
  user: DB_USER,
  password: DB_PASSWORD,
  ...(DB_PORT ? { port: Number(DB_PORT) } : {}),
  options: {
    ...(!DB_PORT && instanceName ? { instanceName } : {}),
    encrypt: DB_ENCRYPT === "true",
    trustServerCertificate: DB_TRUST_SERVER_CERTIFICATE === "true",
  },
};

let poolPromise;

export function getPool() {
  if (!DB_USER || !DB_PASSWORD) {
    return Promise.reject(new Error("DB_USER and DB_PASSWORD must be set in .env"));
  }
  poolPromise ??= new sql.ConnectionPool(config).connect().catch((err) => {
    poolPromise = undefined; // allow a retry on the next request
    throw err;
  });
  return poolPromise;
}

export { sql };
