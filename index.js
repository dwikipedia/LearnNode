import express from "express";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { error } from "console";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

// app.use(express.static("public"));
app.use("/images", express.static("images"));

//Express Middleware
// app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const mockData = JSON.parse(
  await readFile(join(__dirname, "data", "mock.json"), "utf-8")
);

app.get("/", (req, res) => {
  res.json(mockData);
});

app.post("/pokemon/catch", (req, resp) => {
  console.log(req.body);
  resp.send(req.body);
});

//handler
// next is not specific to node/express - rather a middleware
app.get(
  "/next",
  (req, res, next) => {
    console.log("The response from next function");
    next();
  },
  (req, resp) => {
    resp.send("This is the second callback");
  }
);

//Express Routing
app.get("/redirect", (req, resp) => {
  resp.redirect("https://github.com/dwikipedia");
});

//Route Chaining
app
  .route("/pokemon")
  .get((req, resp) => {
    // resp.send("Retrieve pokemon info");
    throw new Error();
  })
  .post((req, resp) => {
    resp.send("Create pokemon info");
  })
  .put((req, resp) => {
    resp.send("Update pokemon info");
  });

app.get("/pokemon/:name", (req, resp) => {
  const pokemonName = req.params.name?.toLowerCase();
  if (!pokemonName) throw new Error();

  const pokemon = mockData.filter((p) => p.name.toLowerCase() === pokemonName);

  resp.send(pokemon);
});

// app.post("/create", (request, response) => {
//   response.send("This is a POST request at /create");
// });

// app.put("/edit", (request, response) => {
//   response.send("This is a PUT request at /edit");
// });

// app.delete("/delete", (request, response) => {
//   response.send("This is a DELETE request at /delete");
// });

app.use((err, req, resp, next) => {
  console.error(err.stack);
  resp.status(500).send("Oh no! The Pokemon is missing!");
});

app.listen(PORT, () => {
  console.log(`The server is running on port ${PORT}!`);
  // console.log(mockData);
});
