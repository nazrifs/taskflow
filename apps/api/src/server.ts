// Responsible for:
// - Starting the HTTP server.
// - Listening on the configured port.

import app from "./app.js";

const PORT = Number(process.env.PORT ?? 4000);

app.listen(PORT, () => {
  console.log(
    `TaskFlow API running at http://localhost:${PORT}`
  );
});