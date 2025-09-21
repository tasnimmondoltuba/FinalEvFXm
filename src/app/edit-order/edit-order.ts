import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Service } from '../service';
import { OrderModel } from '../order/orderModel';
import { ProductModel } from '../order/productModel';

@Component({
  selector: 'app-edit-order',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-order.html',
  styleUrls: ['./edit-order.css']
})
export class EditOrder {

  orderId!: number;
  order!: OrderModel;

  constructor(private route: ActivatedRoute, private router: Router, private service: Service) {
    this.route.params.subscribe(params => {
      this.orderId = +params['id'];
      this.loadOrder();
    });
  }

  loadOrder() {
    this.service.GetOrders().subscribe(data => {
      this.order = data.find(o => o.id === this.orderId)!;
    });
  }

    // Add this method inside the class
addProduct() {
  if (!this.order.products) {
    this.order.products = [];
  }

  // Add a new product with required fields
  const newProduct: ProductModel = {
    id: 0,
    orderId: this.order.id, 
    productName: '',
    quantity: 0,
    unitPrice: 0,
    order: new Date()
  };

  this.order.products.push(newProduct);
}



  updateOrder() {
    this.service.UpdateOrder(this.order).subscribe({
      next: () => {
        alert('Order updated successfully!');
        this.router.navigate(['/Order']);
      },
      error: (err) => console.error(err)
    });
    
  }
}

