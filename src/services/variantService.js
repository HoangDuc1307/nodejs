const Variant = require("../models/variant");

const upsertVariantsService = async (productId, variants) => {
    try {
        if (!Array.isArray(variants)) return [];
        const results = [];
        for (const v of variants) {
            const { size, stock = 0, sku, priceDelta = 0 } = v || {};
            if (!size) continue;
            const updated = await Variant.findOneAndUpdate(
                { productId, size },
                { $set: { stock, sku, priceDelta } },
                { upsert: true, new: true }
            );
            results.push(updated);
        }
        return results;
    } catch (e) {
        console.log(e);
        return [];
    }
};

const listVariantsByProductService = async (productId) => {
    try {
        return await Variant.find({ productId });
    } catch (e) {
        console.log(e);
        return [];
    }
};

const deleteVariantService = async (productId, size) => {
    try {
        return await Variant.findOneAndDelete({ productId, size });
    } catch (e) {
        console.log(e);
        return null;
    }
};

const deleteVariantsByProductService = async (productId) => {
    try {
        return await Variant.deleteMany({ productId });
    } catch (e) {
        console.log(e);
        return { acknowledged: false, deletedCount: 0 };
    }
};

module.exports = {
    upsertVariantsService,
    listVariantsByProductService,
    deleteVariantService,
    deleteVariantsByProductService,
};

