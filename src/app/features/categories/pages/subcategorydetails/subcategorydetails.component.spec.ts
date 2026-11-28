import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SubcategorydetailsComponent } from './subcategorydetails.component';

describe('SubcategorydetailsComponent', () => {
  let component: SubcategorydetailsComponent;
  let fixture: ComponentFixture<SubcategorydetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubcategorydetailsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(SubcategorydetailsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
