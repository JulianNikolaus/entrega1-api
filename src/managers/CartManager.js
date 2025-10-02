const fs = require('fs').promises;
const path = require('path');


class CartManager {
constructor(filename = 'carts.json') {
this.path = path.join(__dirname, '../../data', filename);
}


async _readFile() {
try {
const data = await fs.readFile(this.path, 'utf-8');
return JSON.parse(data || '[]');
} catch (err) {
if (err.code === 'ENOENT') return [];
throw err;
}
}


async _writeFile(data) {
await fs.mkdir(path.dirname(this.path), { recursive: true });
await fs.writeFile(this.path, JSON.stringify(data, null, 2), 'utf-8');
}


_generateId(items) {
if (!Array.isArray(items) || items.length === 0) return 1;
const maxId = items.reduce((max, it) => {
const idNum = Number(it.id) || 0;
return idNum > max ? idNum : max;
}, 0);
return maxId + 1;
}


async createCart() {
const carts = await this._readFile();
const newId = this._generateId(carts);
const newCart = { id: newId, products: [] };
carts.push(newCart);
await this._writeFile(carts);
return newCart;
}


async getCartById(cid) {
const carts = await this._readFile();
return carts.find(c => String(c.id) === String(cid)) || null;
}


async addProductToCart(cid, pid) {
const carts = await this._readFile();
const idx = carts.findIndex(c => String(c.id) === String(cid));
if (idx === -1) return null;


const cart = carts[idx];
const prodIdx = cart.products.findIndex(p => String(p.product) === String(pid));
if (prodIdx === -1) {
cart.products.push({ product: pid, quantity: 1 });
} else {
cart.products[prodIdx].quantity = Number(cart.products[prodIdx].quantity) + 1;
}


carts[idx] = cart;
await this._writeFile(carts);
return cart;
}
}


module.exports = CartManager;