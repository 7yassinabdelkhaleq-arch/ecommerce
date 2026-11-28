import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-slider',
  styleUrl: './slider.component.css',
  templateUrl: './slider.component.html',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class SliderComponent {
  navigation = {
    enabled: false,
    prevEl: '.custom-prev',
    nextEl: '.custom-next',
  };
  breakpoints = {
    0: {
      navigation: { enabled: false },
    },
    769: {
      navigation: { enabled: true },
    },
  };
}
