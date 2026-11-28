import { Component, inject, OnInit, signal } from '@angular/core';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { ShopService } from '../../../../core/services/shop.service';
import { Product } from '../../../../core/models/product.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CardComponent, RouterLink],
  selector: 'app-shop',
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent implements OnInit {
  private readonly shopService = inject(ShopService);
  allProducts = signal<Product[]>([]);
  ngOnInit(): void {
    this.getAllproduct();
  }
  getAllproduct(): void {
    this.shopService.getAllProduct().subscribe({
      next: (res) => {
        console.log(res);
        this.allProducts.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
