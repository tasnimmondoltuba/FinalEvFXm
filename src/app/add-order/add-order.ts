import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Service } from '../service';
import { OrderModel } from '../order/orderModel';
import { ProductModel } from '../order/productModel';

@Component({
  selector: 'app-add-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-order.html',
  styleUrls: ['./add-order.css']
})
export class AddOrder {
  newOrder: OrderModel = new OrderModel(
    0, '', new Date().toISOString(), false, [new ProductModel(0, '', 0, 0, 0, null)]
  );

  constructor(private service: Service, private router: Router) {}

  addOrder() {
    this.service.AddOrder(this.newOrder).subscribe({
      next: (res) => {
        console.log('Order added:', res);

        // Reset form
        this.newOrder = new OrderModel(
          0, '', new Date().toISOString(), false, [new ProductModel(0, '', 0, 0, 0, null)]
        );

        // ✅ Redirect to Order page
        this.router.navigate(['/Order']);
      },
      error: (err) => console.error(err)
    });
  }

  addProduct() {
    this.newOrder.products.push(new ProductModel(0, '', 0, 0, 0, null));
  }
}
