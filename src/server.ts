import express from "express";

const app = express();
const HOST = "0.0.0.0";
const PORT = Number(process.env.PORT) || 4001;

app.get("/", (_request, response) => {
  response.type("text/plain").send("Railway smoke test is running.");
});

app.get("/health", (_request, response) => {
  response.status(200).json({
    ok: true,
    service: "railway-smoke-test",
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, HOST, () => {
  console.log("[server] listening", { host: HOST, port: PORT });
});
