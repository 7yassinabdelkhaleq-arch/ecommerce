import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoriesSerService } from '../../../../core/services/categories-ser.service';
import { Category } from '../../../../core/models/category.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-categories',
  styleUrl: './categories.component.css',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent implements OnInit {
  private readonly categoriesSerService = inject(CategoriesSerService);
  allCategories = signal<Category[]>([]);
  ngOnInit(): void {
    this.getAllCategories();
  }
  getAllCategories(): void {
    this.categoriesSerService.getAllCategories().subscribe({
      next: (res) => {
        console.log(res);
        this.allCategories.set(res.data);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
