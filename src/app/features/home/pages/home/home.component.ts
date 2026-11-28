import { Component } from '@angular/core';
import { SliderComponent } from '../../components/slider/slider.component';
import { CategoriesSectionComponent } from '../../components/categories-section/categories-section.component';
import { ProductSectionComponent } from '../../components/product-section/product-section.component';
import { RouterLink } from '@angular/router';

@Component({
  imports: [SliderComponent, CategoriesSectionComponent, ProductSectionComponent, RouterLink],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {}
