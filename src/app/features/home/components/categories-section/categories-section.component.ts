import { Component, inject, OnInit, signal } from '@angular/core';
import { SectionTitleComponent } from '../../../../shared/ui/section-title/section-title.component';
import { CategoriesSerService } from '../../../../core/services/categories-ser.service';
import { RouterLink } from '@angular/router';
import { Category } from '../../../../core/models/category.interface';

@Component({
  imports: [SectionTitleComponent, RouterLink],
  selector: 'app-categories-section',
  styleUrl: './categories-section.component.css',
  templateUrl: './categories-section.component.html',
})
export class CategoriesSectionComponent implements OnInit {
  private readonly castegoriesSerService = inject(CategoriesSerService);
  allCategories = signal<Category[]>([]);
  ngOnInit(): void {
    this.getAllCategories();
  }
  getAllCategories(): void {
    this.castegoriesSerService.getAllCategories().subscribe({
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
