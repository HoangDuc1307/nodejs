const { createProductService, getAllProductsService, deleteProductByIdService, updateProductByIdService } = require("../services/productServices");

const createProduct = async (req, res) => {
    console.log(req.body);
    const data = await createProductService(name, price, imageUrl);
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
    return res.status(200).json({ message: "Deleted", data });
}

module.exports = { createProduct, getAllProducts, deleteProduct };

const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, imageUrl } = req.body;
    const update = {};
    if (name !== undefined) update.name = name;
    if (price !== undefined) update.price = price;
    if (imageUrl !== undefined) update.imageUrl = imageUrl;
    const data = await updateProductByIdService(id, update);
    if (!data) return res.status(404).json({ message: "Product not found" });
    return res.status(200).json(data);
}

module.exports = { createProduct, getAllProducts, deleteProduct, updateProduct };