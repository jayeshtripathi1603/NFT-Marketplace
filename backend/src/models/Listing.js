const mongoose = require('mongoose');

const ListingSchema = new mongoose.Schema({
  listingId: { type: Number, unique: true },
  nftContract: String,
  tokenId: String,
  seller: String,
  price: String,
  active: Boolean,
  metadataURI: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Listing', ListingSchema);
