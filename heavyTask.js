const { parentPort } = require('worker_threads');

function heavyComputation() {
  let sum = 0;
  for (let i = 0; i < 500_000_000; i++) {
    sum += i;
  }
  return sum;
}

const result = heavyComputation();
parentPort.postMessage(result);


