const express = require('express');
const initSqlJs = require('sql.js');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

let SQL;
let db;

// Laster databasen fra database.db
async function loadDatabase() {
  if (!SQL) SQL = await initSqlJs();
  const filebuffer = fs.readFileSync('Database.db');
  db = new SQL.Database(filebuffer);
}

// Lagrer databasen tilbake til fil
function saveDatabase() {
  const data = db.export();
  fs.writeFileSync('Database.db', Buffer.from(data));
}

// Hent alle produkter
app.get('/produkter', async (req, res) => {
  await loadDatabase();
  const result = db.exec("SELECT * FROM produkter");
  const rows = result[0] ? result[0].values : [];
  res.json(rows);
});

// Hent ett produkt
app.get('/produkter/:id', async (req, res) => {
  await loadDatabase();
  const id = req.params.id;
  const stmt = db.prepare("SELECT * FROM produkter WHERE id = ?");
  stmt.bind([id]);
  const row = stmt.getAsObject();
  res.json(row);
});

// Legg til produkt (admin)
app.post('/admin/produkter', async (req, res) => {
  await loadDatabase();
  const { navn, beskrivelse, pris } = req.body;

  db.run(
    "INSERT INTO produkter (navn, beskrivelse, pris) VALUES (?, ?, ?)",
    [navn, beskrivelse, pris]
  );

  saveDatabase();
  res.json({ message: "Produkt lagt til!" });
});

app.listen(3000, () => {
  console.log("Server kjører på port 3000");
});
