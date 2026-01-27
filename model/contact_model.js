const mongoose = require("mongoose");

const cotact_sehema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String ,required: true },
  timestamp: { type: Date, default: Date.now , required: true },

});
module.exports = mongoose.model("Contact", cotact_sehema);
