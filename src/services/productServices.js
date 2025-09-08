const Product = require("../models/product");
require("dotenv").config();

const createProductService = async (name, price, imageUrl, category) => {
    try {
        let result = await Product.create({
            name: name,
            price: price,
            imageUrl: imageUrl,
            category: category,
        })
        return result;
    } catch (error) {
        console.log(error);
        return null;
    }
};

const getAllProductsService = async () => {
    try {
        let products = await Product.find({});
        return products;
    } catch (error) {
        console.log(error);
        return [];
    }
};

const deleteProductByIdService = async (id) => {
    try {
        const deleted = await Product.findByIdAndDelete(id);
        return deleted;
    } catch (error) {
        console.log(error);
        return null;
    }
};

const updateProductByIdService = async (id, update) => {
    try {
        const updated = await Product.findByIdAndUpdate(id, update, { new: true });
        return updated;
    } catch (error) {
        console.log(error);
        return null;
    }
};


module.exports = {
    createProductService,
    getAllProductsService,
    deleteProductByIdService,
    updateProductByIdService
};