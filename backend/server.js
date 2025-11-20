require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./src/config/db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

connectDB(process.env.MONGO_URI)
  .then(() => console.log('Mongo connected'))
  .catch(err => { console.error(err); process.exit(1); });

app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/notes', require('./src/routes/notes'));

app.get('/api/healthz', (req, res) => res.json({ ok: true, ts: new Date() }));

app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
