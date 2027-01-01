import mongoose, { Schema } from "mongoose";
import { 
    ProductCollection ,
    ProductGender,
    ProductSize,
    ProductStatus,
    ProductVolume,
} from "../libs/enums/product.enum";

const productSchema: Schema = new Schema(
    {
        productStatus: {
            type: String,
            enum: ProductStatus,
            default: ProductStatus.PROCESS,
        },

        productCollection: {
            type: String,   
            enum: ProductCollection,
            required: true,
        },

        productGender: {
            type: String,
            enum: ProductGender,
            default: ProductGender.WOMEN,
        },

        productName: {
            type: String,
            required: true,
        },

        productPrice: {
            type: Number,
            required: true,
        },

        productLeftCount: {
            type: Number,
            required: true,
        },

        productSize: {
            type: String,
            enum: ProductSize,
            default: ProductSize.STANDARD,
        },

        productVolume: {
            type: Number,
            enum: ProductVolume,
            default: ProductVolume.ML_50,
        },

        productDesc: {
            type: String,
            required: true,
        },

        /** O'zbekcha va koreyscha tavsif (ixtiyoriy, bo'lmasa productDesc ko'rsatiladi) */
        productDescUz: {
            type: String,
        },

        productDescKo: {
            type: String,
        },

        productImages: {
            type: [String],
            default: [],
        },

        productViews: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true } // updatedAt, createdAt
);

productSchema.index(
    { productName: 1, productSize: 1, productVolume: 1 },
    { unique: true }
);
export default mongoose.model("Product", productSchema);