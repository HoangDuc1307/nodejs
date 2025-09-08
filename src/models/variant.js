const mongoose = require("mongoose");

const variantSchema = new mongoose.Schema({
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "products", required: true },
    size: { type: String, required: true },
    stock: { type: Number, default: 0 },
    sku: { type: String },
    priceDelta: { type: Number, default: 0 },
}, { timestamps: true });

variantSchema.index({ productId: 1, size: 1 }, { unique: true });

const Variant = mongoose.model("variants", variantSchema);

module.exports = Variant;

