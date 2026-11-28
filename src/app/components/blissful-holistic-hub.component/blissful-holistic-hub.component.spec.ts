import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BlissfulHolisticHubComponent } from './blissful-holistic-hub.component';

describe('BlissfulHolisticHubComponent', () => {
  let component: BlissfulHolisticHubComponent;
  let fixture: ComponentFixture<BlissfulHolisticHubComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlissfulHolisticHubComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BlissfulHolisticHubComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
