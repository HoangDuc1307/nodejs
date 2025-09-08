const CategoryConfig = require("../models/categoryConfig");

const DEFAULT_CONFIGS = {
    'giay-dep': {
        key: 'giay-dep',
        displayName: 'Giày dép',
        sizeMode: 'shoes',
        predefinedSizes: ['38','39','40','41','42','43','44','45'],
        allowManual: false,
    },
    'thoi-trang': {
        key: 'thoi-trang',
        displayName: 'Thời trang',
        sizeMode: 'manual',
        predefinedSizes: [],
        allowManual: false,
        metadata: {
            typeSets: {
                'ao': ['S','M','L','XL','XXL'],
                'quan': ['28','29','30','31','32','33','34','36']
            }
        }
    },
    'dien-tu': {
        key: 'dien-tu',
        displayName: 'Đồ điện tử',
        sizeMode: 'electronics',
        predefinedSizes: [],
        allowManual: false,
    },
    'phu-kien': {
        key: 'phu-kien',
        displayName: 'Phụ kiện',
        sizeMode: 'manual',
        predefinedSizes: [],
        allowManual: true,
    },
};

const getCategoryConfigService = async (key) => {
    try {
        const found = await CategoryConfig.findOne({ key });
        if (found) return found;
        if (DEFAULT_CONFIGS[key]) {
            // seed default if missing
            const seeded = await CategoryConfig.findOneAndUpdate(
                { key },
                { $set: DEFAULT_CONFIGS[key] },
                { upsert: true, new: true }
            );
            return seeded;
        }
        return null;
    } catch (e) {
        console.log(e);
        return null;
    }
};

const listCategoryConfigsService = async () => {
    try {
        const list = await CategoryConfig.find({}).sort({ key: 1 });
        // ensure defaults exist at least in memory; optionally seed all
        const keys = new Set(list.map(c => c.key));
        const toSeed = Object.keys(DEFAULT_CONFIGS).filter(k => !keys.has(k));
        if (toSeed.length > 0) {
            const docs = toSeed.map(k => DEFAULT_CONFIGS[k]);
            await CategoryConfig.insertMany(docs, { ordered: false }).catch(() => {});
            return await CategoryConfig.find({}).sort({ key: 1 });
        }
        return list;
    } catch (e) {
        console.log(e);
        return [];
    }
};

const upsertCategoryConfigService = async (payload) => {
    try {
        const { key, ...rest } = payload || {};
        if (!key) return null;
        return await CategoryConfig.findOneAndUpdate({ key }, { $set: rest, key }, { upsert: true, new: true });
    } catch (e) {
        console.log(e);
        return null;
    }
};

const deleteCategoryConfigService = async (key) => {
    try {
        return await CategoryConfig.findOneAndDelete({ key });
    } catch (e) {
        console.log(e);
        return null;
    }
};

module.exports = {
    getCategoryConfigService,
    listCategoryConfigsService,
    upsertCategoryConfigService,
    deleteCategoryConfigService,
};

