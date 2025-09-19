import { AxiosInstance } from "axios";
import { ApiResponseType } from "../api-response-type";
import { ProductVariantType } from "../product-variant/product-variant-action";

export type ProductImageType = {
    id: string;
    productId: string;
    imageUrl: string;
    isPrimary: boolean;
}


export type ProductType = {
    id: string;
    name: string;
    description: string;
    careInstructions: string;
    categoryId: string;
    brandId: string;
    categoryName: string;
    brandName: string;
    webRootPath: string;
    variants: ProductVariantType[];
    images: ProductImageType[];
}




export type FrontendProductType = {
    id: string;
    name: string;
    price: number;
    originalPrice: number;
    images: string[];
    category: string;
    material: string;
    sizes: string[];
    colors: string[];
    description: string;
    careInstructions: string;
    inStock: boolean;
    rating: number;
    reviewCount: number;
    isNew: boolean;
    isFeatured: boolean;
};

export async function GetAllProduct(axios: AxiosInstance): Promise<ApiResponseType<ProductType>> {
    const response = await axios.get("/Product");
    response.data.Data = response.data;
    return response?.data;
}


export async function GetProducteById(axios: AxiosInstance, id: number): Promise<ApiResponseType<ProductType>> {
    const response = await axios.get(`/Product/${id}`);
    response.data.Data = response.data;
    return response.data;
}

