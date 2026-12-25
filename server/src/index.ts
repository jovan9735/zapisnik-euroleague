import express from 'express';

const app = express();
const port = Number(process.env.PORT) || 3001;

app.use(express.json());

app.listen(port, () => {
  console.log(`Zapisnik server sluša na http://localhost:${port}`);
});
