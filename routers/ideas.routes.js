const express = require("express");

const route = express.Router();

const idea_controller = require("../controllers/ideas.controller");

const idea_mw = require("../middleware/ideas.mw");

/**
 start define the routes

 */

/**
 * Route for fetch all ideas  -- 127.0.0.1/8080/ideas_app/v1/ideas
 *
 */

route.get("/ideas", idea_controller.getAllIdeas);
/**
  

  * Route for fetch idea based on id  -- 127.0.0.1/8080/ideas_app/v1/ideas
  * 
  */

route.get("/ideas/:id", idea_controller.getIdeaBasedOnId);

/* Route for creating new idea
 *
 */

route.post("/ideas", idea_mw.validate_POST_Req_body, idea_controller.addIdeas);

//Route for the updation in ideas

//route.put("/ideas/:id",idea_controller.updateIdea)

//adding middleware
route.put(
  "/ideas/:id",
  idea_mw.validate_PUT_Req_body,
  idea_controller.updateIdea,
);

//Route for deleting idea
route.delete("/ideas/:id", idea_controller.deleteIdea);

module.exports = route;
