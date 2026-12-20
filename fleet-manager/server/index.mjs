// Express API for the Fleet Manager app.
// Start with `npm run server` (loads .env) or `npm run dev:all` (with Next.js).
import express from "express";
import { getPool, sql } from "./db.mjs";

const app = express();

// Joins Users only for the username; the password column is never selected.
const SELECT_VEHICLES = `
  SELECT v.id, v.car_year, v.make, v.model, v.mileage, v.purchase_mileage,
         v.purchase_price, v.purchase_date, v.owner_id, u.username AS owner,
         v.vehicle_type
  FROM dbo.Vehicle v
  JOIN dbo.Users u ON u.id = v.owner_id`;

// The nchar columns come back space-padded, so trim them.
const trim = (s) => (s == null ? null : s.trimEnd());

function toCar(row) {
  return {
    id: row.id,
    make: trim(row.make),
    model: trim(row.model),
    year: row.car_year,
    mileage: row.mileage,
    purchaseMileage: row.purchase_mileage,
    purchasePrice: row.purchase_price,
    purchaseDate: row.purchase_date ? row.purchase_date.toISOString().slice(0, 10) : null,
    ownerId: row.owner_id,
    owner: trim(row.owner),
    vehicleType: trim(row.vehicle_type),
  };
}

// Wraps async handlers so errors reach the error middleware.
const route = (fn) => (req, res, next) => fn(req, res, next).catch(next);

const parseId = (raw) => {
  const id = Number(raw);
  return Number.isInteger(id) && id > 0 ? id : null;
};

app.get("/api/vehicles", route(async (_req, res) => {
  const pool = await getPool();
  const { recordset } = await pool.request().query(`${SELECT_VEHICLES} ORDER BY v.id`);
  res.json(recordset.map(toCar));
}));

app.get("/api/vehicles/:id", route(async (req, res) => {
  const id = parseId(req.params.id);
  if (!id) return res.status(400).json({ error: "Invalid id" });
  const pool = await getPool();
  const { recordset } = await pool.request()
    .input("id", sql.Int, id)
    .query(`${SELECT_VEHICLES} WHERE v.id = @id`);
  if (!recordset.length) return res.status(404).json({ error: "Vehicle not found" });
  res.json(toCar(recordset[0]));
}));

// Express identifies error handlers by their four parameters, so _next must stay.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Database error" });
});

const port = Number(process.env.API_PORT) || 4000;
app.listen(port, () => console.log(`Fleet Manager API listening on http://localhost:${port}`));
