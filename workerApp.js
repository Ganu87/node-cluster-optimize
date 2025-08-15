const express = require('express');
const { Worker } = require('worker_threads');
const path = require('path');

const app = express();

app.get('/heavy', (req, res) => {
  const worker = new Worker(path.resolve(__dirname, 'heavyTask.js'));

  worker.on('message', result => {
    res.json({ result });
  });

  worker.on('error', err => {
    res.status(500).json({ error: err.message });
  });

  worker.on('exit', code => {
    if (code !== 0)
      console.error(new Error(`Worker stopped with exit code ${code}`));
  });
});

app.listen(3000, () => {
  console.log(`Worker ${process.pid} started`);
});
