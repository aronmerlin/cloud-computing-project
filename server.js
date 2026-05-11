const http = require('http');
const { Firestore } = require('@google-cloud/firestore');
const { Storage } = require('@google-cloud/storage');

const firestore = new Firestore();
const storage = new Storage();

const bucketName = 'cloud-storage-bucket-123'; // DEIN Bucket Name

const server = http.createServer(async (req, res) => {

  // Startseite
  if (req.url === '/') {
    res.write('Hallo aus der Cloud');
    res.end();
  }

  // Firestore: Todo speichern
  else if (req.url === '/todo') {
    const docRef = await firestore.collection('todos').add({
      title: 'Test Todo',
      done: false,
      createdAt: new Date()
    });

    res.write('Todo gespeichert: ' + docRef.id);
    res.end();
  }

  // Firestore: Todos anzeigen
  else if (req.url === '/todos') {
    const snapshot = await firestore.collection('todos').get();

    let todos = [];
    snapshot.forEach(doc => {
      todos.push({ id: doc.id, ...doc.data() });
    });

    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify(todos));
    res.end();
  }

  // Cloud Storage: Datei hochladen
  else if (req.url === '/upload') {

    const fileName = 'test.txt';
    const file = storage.bucket(bucketName).file(fileName);

    const stream = file.createWriteStream();

    stream.on('finish', () => {
      res.write('Datei hochgeladen');
      res.end();
    });

    stream.on('error', (err) => {
      res.write('Fehler: ' + err);
      res.end();
    });

    stream.end('Hallo aus Cloud Storage 🚀');
  }

  // SQL: User hinzufügen
  else if (req.url === '/add-user') {
    await db.query("INSERT INTO users (name) VALUES ('Max')");
    res.write('User hinzugefügt');
    res.end();
  }

  // SQL: User anzeigen
  else if (req.url === '/users') {
    const result = await db.query('SELECT * FROM users');

    res.setHeader('Content-Type', 'application/json');
    res.write(JSON.stringify(result.rows));
    res.end();
  }

  else {
    res.write('Route nicht gefunden');
    res.end();
  }

});

const { Client } = require('pg');

const db = new Client({
  host: '34.141.126.240',
  user: 'postgres',
  password: 'testtesttest123',   
  database: 'appdb',
  port: 5432,
});

db.connect();

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server läuft auf Port ${PORT}`);
});