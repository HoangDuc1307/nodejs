const express = require("express");
const { createProduct, getAllProducts, deleteProduct, updateProduct } = require('../controllers/productController');
const { upsertVariants, listVariantsByProduct, deleteVariant } = require('../controllers/variantController');
const upload = require("../utils/upload");

const routerAPI = express.Router();

routerAPI.post("/", createProduct);
routerAPI.get("/", getAllProducts);
routerAPI.delete("/:id", deleteProduct);
routerAPI.put("/:id", updateProduct);
routerAPI.post("/upload", upload.single("image"), (req, res) => {
    const relativePath = `/uploads/${req.file.filename}`;
    const absoluteUrl = `${req.protocol}://${req.get('host')}${relativePath}`;
    res.json({ imageUrl: relativePath, url: absoluteUrl });
});

// Variant endpoints
routerAPI.get('/:productId/variants', listVariantsByProduct);
routerAPI.post('/:productId/variants', upsertVariants);
routerAPI.delete('/:productId/variants', deleteVariant);

module.exports = routerAPI;