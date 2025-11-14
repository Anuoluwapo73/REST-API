const mongoose = require("mongoose");

//Define a schema (structure of a User document)
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true, //The field must be provided
  },
  email: {
    type: String,
    required: true,
    unique: true, //No two users can use same email
  },
  age: {
    type: Number,
    default: 18, //Default value if not provided
  },
});

//Export the model so we can use it in server.js
module.exports = mongoose.model("User", UserSchema);
