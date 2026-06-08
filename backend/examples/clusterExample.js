const cluster = require("cluster");
const http = require("http");
const os = require("os");

const workerCount = Math.min(os.cpus().length, 2);
const port = 5050;

if (cluster.isPrimary) {
  console.log(`Primary process ${process.pid} is running.`);

  for (let index = 0; index < workerCount; index += 1) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`Worker ${worker.process.pid} stopped. Starting a replacement.`);
    cluster.fork();
  });
} else {
  http
    .createServer((req, res) => {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          message: "Cluster worker handled this request.",
          workerPid: process.pid
        })
      );
    })
    .listen(port, () => {
      console.log(`Worker ${process.pid} listening on http://localhost:${port}`);
    });
}
