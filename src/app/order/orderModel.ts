import { ProductModel } from "./productModel";

export class OrderModel {
  constructor(
    public id: number,
    public orderName: string,
    public orderDate: string,
    public isShipped: boolean,
    public products: ProductModel[]
  ) {}
}