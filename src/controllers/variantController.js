const { upsertVariantsService, listVariantsByProductService, deleteVariantService } = require("../services/variantService");

const upsertVariants = async (req, res) => {
    const { productId } = req.params;
    const { variants } = req.body;
    const data = await upsertVariantsService(productId, variants);
    return res.status(200).json({ variants: data });
};

const listVariantsByProduct = async (req, res) => {
    const { productId } = req.params;
    const data = await listVariantsByProductService(productId);
    return res.status(200).json({ variants: data });
};

const deleteVariant = async (req, res) => {
    const { productId } = req.params;
    const { size } = req.query;
    const data = await deleteVariantService(productId, size);
    return res.status(200).json(data);
};

module.exports = { upsertVariants, listVariantsByProduct, deleteVariant };

