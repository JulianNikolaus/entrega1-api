const express = require("express");

const router = express.Router();
let carts = [];

router.post("/", (req, res) => {
  const newCart = {
    id: carts.length > 0 ? carts[carts.length - 1].id + 1 : 1,
    products: [],
  };
  carts.push(newCart);
  res.status(201).json(newCart);
});

router.get("/:cid", (req, res) => {
  const cid = parseInt(req.params.cid);
  const cart = carts.find((c) => c.id === cid);
  if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });
  res.json(cart);
});

router.post("/:cid/product/:pid", (req, res) => {
  const cid = parseInt(req.params.cid);
  const pid = parseInt(req.params.pid);

  const cart = carts.find((c) => c.id === cid);
  if (!cart) return res.status(404).json({ error: "Carrito no encontrado" });

  const productInCart = cart.products.find((p) => p.product === pid);

  if (productInCart) {
    productInCart.quantity += 1;
  } else {
    cart.products.push({ product: pid, quantity: 1 });
  }

  res.status(201).json(cart);
});

module.exports = router;
