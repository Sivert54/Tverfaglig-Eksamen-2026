// 1. Vi henter sql.js (SQLite i JavaScript)
const initSqlJs = require('sql.js');

// 2. Vi henter fs for å lagre databasefilen
const fs = require('fs');

(async () => {
  // 3. Starter SQLite
  const SQL = await initSqlJs();

  // 4. Lager en ny database i minnet
  const db = new SQL.Database();

  // 5. Lager tabellen "produkter"
  db.run(`
    CREATE TABLE produkter (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      navn TEXT,
      beskrivelse TEXT,
      pris REAL
    );
  `);

  // 6. Eksporterer databasen til en fil
  const data = db.export();
  fs.writeFileSync('Database.db', Buffer.from(data));

  console.log("Database opprettet!");
})();
