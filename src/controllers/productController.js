const { createProductService, getAllProductsService, deleteProductByIdService, updateProductByIdService } = require("../services/productServices");
const fs = require("fs");
const path = require("path");

const createProduct = async (req, res) => {
    const { name, price, imageUrl, category } = req.body;
    const data = await createProductService(name, price, imageUrl, category);
    // Seed default variants based on category config so size table isn't empty
    try {
        if (data && data._id && category) {
            const { getCategoryConfigService } = require('../services/categoryConfigService');
            const { upsertVariantsService } = require('../services/variantService');
            const cfg = await getCategoryConfigService(category);
            let variantsToSeed = [];
            if (cfg && typeof cfg === 'object') {
                const mode = cfg.sizeMode;
                const predefined = Array.isArray(cfg.predefinedSizes) ? cfg.predefinedSizes : [];
                const typeSets = cfg?.metadata && typeof cfg.metadata === 'object' ? cfg.metadata.typeSets : null;
                if (mode === 'electronics') {
                    variantsToSeed = [{ size: 'default', stock: 0, sku: '', priceDelta: 0 }];
                } else if (typeSets && typeof typeSets === 'object') {
                    const sizes = Object.values(typeSets).flat().map(s => String(s));
                    variantsToSeed = sizes.map(sz => ({ size: sz, stock: 0, sku: '', priceDelta: 0 }));
                } else if (predefined.length > 0) {
                    variantsToSeed = predefined.map(sz => ({ size: String(sz), stock: 0, sku: '', priceDelta: 0 }));
                }
            } else if (category === 'giay-dep') {
                variantsToSeed = Array.from({ length: 8 }, (_, i) => String(38 + i)).map(sz => ({ size: sz, stock: 0, sku: '', priceDelta: 0 }));
            }
            if (variantsToSeed.length > 0) {
                await upsertVariantsService(String(data._id), variantsToSeed);
            }
        }
    } catch (e) {
        console.log('Failed to seed variants on product creation:', e);
    }
    return res.status(200).json(data);
}

const getAllProducts = async (req, res) => {
    const data = await getAllProductsService();
    return res.status(200).json(data);
}

const deleteProduct = async (req, res) => {
    const { id } = req.params;
    const data = await deleteProductByIdService(id);
    if (!data) return res.status(404).json({ message: "Product not found" });
    // Remove image file if present
    try {
        const imagePath = data?.imageUrl;
        if (imagePath) {
            const fileName = path.basename(imagePath);
            const filePath = path.join(__dirname, "../uploads", fileName);
            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }
        }
    } catch (err) {
        console.log("Failed to delete image file:", err);
    }
    // Cascade delete variants
    try {
        const { deleteVariantsByProductService } = require('../services/variantService');
        await deleteVariantsByProductService(id);
    } catch (e) {
        console.log('Failed to delete variants for product:', id, e);
    }
    return res.status(200).json({ message: "Deleted", data });
}

const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, imageUrl, category } = req.body;
    const update = {};
    if (name !== undefined) update.name = name;
    if (price !== undefined) update.price = price;
    if (imageUrl !== undefined) update.imageUrl = imageUrl;
    if (category !== undefined) update.category = category;
    const data = await updateProductByIdService(id, update);
    if (!data) return res.status(404).json({ message: "Product not found" });
    return res.status(200).json(data);
}

module.exports = { createProduct, getAllProducts, deleteProduct, updateProduct };