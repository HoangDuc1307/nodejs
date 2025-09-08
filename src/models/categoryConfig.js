const mongoose = require("mongoose");

const categoryConfigSchema = new mongoose.Schema({
    key: { type: String, required: true, unique: true },
    displayName: { type: String, required: true },
    sizeMode: { type: String, enum: ['shoes','fashion_top','fashion_bottom','electronics','manual','none'], required: true },
    predefinedSizes: { type: [String], default: [] },
    allowManual: { type: Boolean, default: false },
    metadata: { type: mongoose.Schema.Types.Mixed },
}, { timestamps: true });

const CategoryConfig = mongoose.model("category_configs", categoryConfigSchema);

module.exports = CategoryConfig;

