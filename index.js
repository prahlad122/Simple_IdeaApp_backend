/**
 * server file -- this is the startpoint of the app
 *
 */

const express = require("express");
const app = express();

const PORT = 8080;
app.use(express.json()); //middleware

const idea_route = require("./routers/ideas.routes");
app.use("/ideas_app/v1/", idea_route);                //no need to change here route file takes all care

app.listen(PORT, () => {
  console.log(`server started at ${PORT}`);
});
