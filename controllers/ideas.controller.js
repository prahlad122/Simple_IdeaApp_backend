const ideas = require("../model/indea.model");

let id = 3; //initial last id number of idea stored

/**
 controller to fetch all the ideas present in the system
 */

exports.getAllIdeas = (req, res) => {
  //I will have to read the idea from teh ideas model file
  res.status(200).send(ideas);
};

/**
 controller to fetch all the ideas based on id present in the system
 */

exports.getIdeaBasedOnId = (req, res) => {
  const idea_id = req.params.id;
  if (ideas[idea_id]) {
    res.status(200).send(ideas[idea_id]);
  } else {
    console.log(`idea with the id: ${idea_id} is not present`);
    res.status(404).send({
      message: `Idea with the id : ${idea_id} is not present:`,
    });
  }
};

/**
 controller to add  the ideas in the system
 */

exports.addIdeas = (req, res) => {
  //logic to creater new idea
  id++; //increase the number of ideas
  idea_object = req.body;
  idea_object["id"] = id; //read object id set as id
  ideas[id] = idea_object; //parent ideas object me ye wala object add ho jayega with id number

  //Return the response
  res.status(201).send(idea_object);
};

/**
 controller for  the updating  ideas in the system
 */
exports.updateIdea = (req, res) => {
  //read the idea with the id
  const idea_id = req.params.id;
  //check the idea is exist or not

  if (ideas[idea_id]) {
    const idea_obj = req.body;
    ideas[idea_id] = idea_obj; //add this object with the id in parent object ideas
    res.status(200).send(idea_obj);
  } else {
    res.status(404).send({
      message: `Idea doesn't exist for the given requested id ${idea_id}`,
    });
  }
};

/**
 controller for  the deleting  ideas in the system
 */

exports.deleteIdea = (req, res) => {
  //read idea the id
  const idea_id = req.params.id;
  if (ideas[idea_id]) {
    delete ideas[idea_id];
    res.status(200).send({
      message: `idea with this id ${idea_id} has been deleted`,
    });
  } else {
    res.status(404).send({
      message: `idea with ${idea_id} id is not exist: `,
    });
  }
};
