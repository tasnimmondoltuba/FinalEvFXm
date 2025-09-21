import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Service } from '../service';
import { OrderModel } from './orderModel';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order.html',
  styleUrls: ['./order.css']
})
export class Order {

  OrderList: OrderModel[] = [];

  constructor(private service: Service) {
    this.loadOrders();
  }

  loadOrders() {
    this.service.GetOrders().subscribe(data => {
      this.OrderList = data;
    });
  }

  // নতুন order create করা
  createOrder() {
    const newOrder = new OrderModel(
      0,
      'New Order',
      new Date().toISOString(),
      false,
      [
        { id: 0, productName: 'New Product', quantity: 10, unitPrice: 100, orderId: 0, order: null }
      ]
    );

    this.service.AddOrder(newOrder).subscribe({
      next: (res) => {
        console.log('Order added:', res);
        this.loadOrders(); // refresh list
      },
      error: (err) => console.error(err)
    });
  }

  deleteOrder(id: number) {
    if (confirm('Are you sure you want to delete this order?')) {
      this.service.DeleteOrder(id).subscribe(() => this.loadOrders());
    }
  }
}
