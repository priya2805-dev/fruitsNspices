import mongoose from "mongoose";

// Create a schema for Product
const productSchema = new mongoose.Schema({
  name: { type: String, required: true },        // Product name
  description: { type: String, default: "" },    // Product description 
  price: { type: Number, required: true },       // Price of the product
  category: { type: String, default: "Fruit" },  // Category like Fruit, Spice
  image: { type: String, default: "" },          // URL or path of product image
}, { timestamps: true }); 
const Product = mongoose.model("Product", productSchema);
export default Product;
