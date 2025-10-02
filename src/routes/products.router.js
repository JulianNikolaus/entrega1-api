const express = require("express");
const ProductManager = require("../managers/ProductManager");

const router = express.Router();
const productManager = new ProductManager("./data/products.json");

router.get("/", (req, res) => {
  const products = productManager.getProducts();
  res.json(products);
});

router.get("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = productManager.getProductById(id);
  if (!product) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(product);
});

// Agregar producto
router.post("/", (req, res) => {
  const newProduct = productManager.addProduct(req.body);
  res.status(201).json(newProduct);
});

router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const updated = productManager.updateProduct(id, req.body);
  if (!updated) return res.status(404).json({ error: "Producto no encontrado" });
  res.json(updated);
});

router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = productManager.deleteProduct(id);
  if (!deleted) return res.status(404).json({ error: "Producto no encontrado" });
  res.json({ message: "Producto eliminado" });
});

module.exports = router;
