import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotifyOrderComponent } from './notify-order.component';

describe('NotifyOrderComponent', () => {
  let component: NotifyOrderComponent;
  let fixture: ComponentFixture<NotifyOrderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotifyOrderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotifyOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
