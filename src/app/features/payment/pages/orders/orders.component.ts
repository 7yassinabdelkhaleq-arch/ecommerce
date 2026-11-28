import { Component, inject, OnInit, signal } from '@angular/core';
import { AllordersService } from '../../models/allorders.service';
import { RouterLink } from '@angular/router';
import { Orders } from '../../interfaces/orders.interface';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-orders',
  styleUrl: './orders.component.css',
  templateUrl: './orders.component.html',
})
export class OrdersComponent implements OnInit {
  private readonly allordersService = inject(AllordersService);
  numberOfOrders = signal(0);
  allUserOders = signal<Orders[]>([]);
  expandedOrderId = signal<string | null>(null);
  toggleDetails(orderId: string): void {
    this.expandedOrderId.update((currentId) => (currentId === orderId ? null : orderId));
  }
  ngOnInit(): void {
    this.getUserOrders();
  }
  getUserOrders(): void {
    this.allordersService.getUserOrders().subscribe({
      next: (res) => {
        console.log(res);
        this.allUserOders.set(res);
        this.numberOfOrders.set(res.length);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
