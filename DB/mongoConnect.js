const { required, string } = require('joi');
const mongoose = require('mongoose');
const URI = process.env.MONGOURI;
mongoose.connect(URI)
    .then(() => console.log('connected successfully to mongo atlas'))
    .catch((err) => {console.error("connection error:", err)
    });

const ProductSchema = mongoose.Schema({
    id: {type: Number},
    name: { type: String, required: true},
    price: { type: Number, required: true },
    description: { type: String },
    category: {type: String, required: true}
})
const Product = mongoose.model('Product', ProductSchema)

module.exports = { Product }