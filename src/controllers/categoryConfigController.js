const { getCategoryConfigService, listCategoryConfigsService, upsertCategoryConfigService, deleteCategoryConfigService } = require("../services/categoryConfigService");

const getCategoryConfig = async (req, res) => {
    const { key } = req.params;
    const data = await getCategoryConfigService(key);
    return res.status(200).json(data);
};

const listCategoryConfigs = async (req, res) => {
    const data = await listCategoryConfigsService();
    return res.status(200).json({ configs: data });
};

const upsertCategoryConfig = async (req, res) => {
    const data = await upsertCategoryConfigService(req.body);
    return res.status(200).json(data);
};

const deleteCategoryConfig = async (req, res) => {
    const { key } = req.params;
    const data = await deleteCategoryConfigService(key);
    return res.status(200).json(data);
};

module.exports = { getCategoryConfig, listCategoryConfigs, upsertCategoryConfig, deleteCategoryConfig };

