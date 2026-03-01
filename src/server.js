require("dotenv").config();
const app = require("./app");
const { connectDb } = require("./db");

const port = Number(process.env.PORT || 3000);

connectDb()
  .then((uri) => {
    app.listen(port, () => {
      console.log(`MongoDB: ${uri}`);
      console.log(`API: http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("ERRO_CONEXAO_MONGODB");
    console.error(String(err && err.message ? err.message : err));
    process.exit(1);
  });
