import { AxiosInstance } from "axios";
import { ApiResponseType } from "../api-response-type";


export type ProductVariantType = {
    id?: string;
    productId: string;
    productName: string;
    sizeId: string;
    colorId: string;
    sizeName: string;
    colorName: string;
    sku: string;
    price: number;
    stock: number;
}


export async function GetAllProductVariant(axios: AxiosInstance): Promise<ApiResponseType<ProductVariantType>> {
    const response = await axios.get("/Product/variants");
    response.data.Data = response.data;
    return response?.data;
}


export async function GetProducteVariantById(axios: AxiosInstance, id: number): Promise<ApiResponseType<ProductVariantType>> {
    const response = await axios.get(`/Product/variants/${id}`);
    response.data.Data = response.data;
    return response.data;

}




