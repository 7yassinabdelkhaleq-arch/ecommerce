import { Component, inject, input, OnInit } from '@angular/core';
import { SubcategorydetailsService } from '../../../../core/services/subcategorydetails.service';

@Component({
  imports: [],
  selector: 'app-subcategorydetails',
  styleUrl: './subcategorydetails.component.css',
  templateUrl: './subcategorydetails.component.html',
})
export class SubcategorydetailsComponent implements OnInit {
  private readonly subcategorydetailsService = inject(SubcategorydetailsService);

  id = input('');
  ngOnInit(): void {
    this.getSubDetails(this.id()!);
    this.getSubData(this.id());
  }
  getSubDetails(id: string): void {
    this.subcategorydetailsService.getSubCategoryDetails(id).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  getSubData(id: string): void {
    this.subcategorydetailsService.getSpecificSubCategory(id).subscribe({
      next: (res) => {
        console.log(res);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
