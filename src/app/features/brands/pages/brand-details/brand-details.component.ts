import { Component, inject, input, OnInit, signal } from '@angular/core';
import { BrandsService } from '../../services/brands.service';
import { RouterLink } from '@angular/router';
import { Brand } from '../../models/brand.interface';
import { BrandDetails } from '../../models/brand-details.interface';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  imports: [RouterLink, CardComponent],
  selector: 'app-brand-details',
  styleUrl: './brand-details.component.css',
  templateUrl: './brand-details.component.html',
})
export class BrandDetailsComponent implements OnInit {
  private readonly brandsService = inject(BrandsService);
  brandDetails = signal<Brand>({} as Brand);
  brandDetailsData = signal<BrandDetails[]>([]);
  id = input('');
  ngOnInit(): void {
    this.getSpecificBrandData(this.id());
    this.getSpecificBrand(this.id());
    console.log(this.id());
  }
  getSpecificBrandData(brandId: string): void {
    this.brandsService.getSpecificBrandData(brandId).subscribe({
      next: (res) => {
        console.log(res.data);
        this.brandDetailsData.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  getSpecificBrand(brandId: string): void {
    this.brandsService.getSpecificBrand(brandId).subscribe({
      next: (res) => {
        console.log(res);
        this.brandDetails.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
