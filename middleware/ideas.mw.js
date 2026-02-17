exports.validate_POST_Req_body = (req, res, next) => {
  const idea_obj = req.body;
  //validate the idea_name is present or not

  if (!idea_obj["idea_name"]) {
    return res.status(400).send({
      message: `Bad request body , "idea_name" is not present in request body`,
    });
  }

  // validate the author_name is present or not

  if (!idea_obj["author_name"]) {
    return res.status(400).send({
      message: `Bad request body , "author_name" is not present in request body`,
    });
  }
  // validate the idea_description is present or not

  if (!idea_obj["id"]) {
    return res.status(400).send({
      message: `Bad request body , "id" is not present in request body`,
    });
  }

  next();
};

exports.validate_PUT_Req_body = (req, res, next) => {
  const idea_obj = req.body;

  //validate if the id field is present
  if (!idea_obj["id"]) {
    return res.status(400).send({
      message: `Bad request body , "id" is not present in request body`,
    });
  }

  //validate the id in param and id in body matches
  if (idea_obj["id"] != req.params.id) {
    return res.status(400).send({
      message: `id field in body : ${idea_obj["id"]} is not matches with the id in params:${req.params.id} `,
    });
  }

  if (!idea_obj["idea_name"]) {
    return res.status(400).send({
      message: `Bad request body , "idea_name" is not present in request body`,
    });
  }

  // validate the author_name is present or not

  if (!idea_obj["author_name"]) {
    return res.status(400).send({
      message: `Bad request body , "author_name" is not present in request body`,
    });
  }
  // validate the idea_description is present or not

  if (!idea_obj["id"]) {
    return res.status(400).send({
      message: `Bad request body , "id" is not present in request body`,
    });
  }

  next();
};
