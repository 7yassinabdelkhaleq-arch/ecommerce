import { Component, inject, input, signal } from '@angular/core';
import { CategoriesSerService } from '../../../../../core/services/categories-ser.service';
import { Category } from '../../../../../core/models/category.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-categories-details',
  styleUrl: './categories-details.component.css',
  templateUrl: './categories-details.component.html',
})
export class CategoriesDetailsComponent {
  private readonly castegoriesSerService = inject(CategoriesSerService);
  subCategories = signal<Category[]>([]);
  categoryInfo = signal<Category>({} as Category);
  id = input('');
  ngOnInit(): void {
    this.getSpecificCategory(this.id());
    this.getAllSubCategoriesOnCategory(this.id());
  }
  getSpecificCategory(cateId: string): void {
    this.castegoriesSerService.getSpecificCategory(cateId).subscribe({
      next: (res) => {
        console.log(res);
        this.categoryInfo.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  getAllSubCategoriesOnCategory(cateId: string): void {
    this.castegoriesSerService.getAllSubCategoriesOnCategory(cateId).subscribe({
      next: (res) => {
        console.log(res);
        this.subCategories.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
