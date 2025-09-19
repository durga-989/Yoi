const mongoose = require('mongoose');

const domainSchema = new mongoose.Schema({
  domain: { type: String, required: true }, // e.g., "restaurants", "hotels", ...
  name: { type: String, required: true },
  image: { type: String },
  location: { type: String },
  rating: { type: Number },
  opening: { type: String },
  closing: { type: String },
  phone: { type: String },
  menu: { type: Array, default: [] }, // array of {name, price, description}
  extra: { type: Object } // any extra details
});

module.exports = mongoose.model('DomainItem', domainSchema);
