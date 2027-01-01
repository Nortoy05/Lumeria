import { ObjectId } from "mongoose";
import {
    ProductCollection,
    ProductGender,
    ProductSize,
    ProductStatus,
} from "../enums/product.enum";

export interface Product {
    _id: ObjectId;
    productStatus: ProductStatus;
    productCollection: ProductCollection;
    productGender: ProductGender;
    productName: string;
    productPrice: string;
    productLeftCount:number;
    productSize: ProductSize;
    productVolume: number;
    productDesc?: string;
    productDescUz?: string;
    productDescKo?: string;
    productImages: string[];
    productViews: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface ProductInput {
    productStatus?: ProductStatus;
    productCollection: ProductCollection;
    productGender: ProductGender;
    productName: string;
    productPrice: string;
    productLeftCount:number;
    productSize?: ProductSize;
    productVolume?: number;
    productDesc?: string;
    productDescUz?: string;
    productDescKo?: string;
    productImages?: string[];
    productViews?: number;
}
