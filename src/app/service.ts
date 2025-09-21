import { HttpClient }   from '@angular/common/http';
import { Injectable }   from '@angular/core';
import { Observable }   from 'rxjs';
import { OrderModel } from './order/orderModel';




@Injectable({
  providedIn: 'root'
})
export class Service {

  baseUrl:string = 'https://localhost:7229/api/Orders/'
  constructor(public http:HttpClient)
  {
  }

public GetOrders(): Observable<OrderModel[]> {

  return this.http.get<OrderModel[]>(this.baseUrl+'GetALL');
  }


  AddOrder(order: OrderModel): Observable<OrderModel> {
    return this.http.post<OrderModel>(this.baseUrl + 'Create', order);
  }

  UpdateOrder(order: OrderModel): Observable<OrderModel> {
    return this.http.put<OrderModel>(`${this.baseUrl + 'Update'}/${order.id}`, order);
  }

  DeleteOrder(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl + 'Delete'}/${id}`);
  }
  
}

