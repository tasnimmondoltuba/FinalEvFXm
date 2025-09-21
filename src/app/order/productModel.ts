export class ProductModel {
  constructor(
    public id: number,
    public productName: string,
    public quantity: number,
    public unitPrice: number,
    public orderId: number,
    public order: any | null
  ) {}
}