import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboradPageComponent } from './dashborad-page.component';

describe('DashboradPageComponent', () => {
  let component: DashboradPageComponent;
  let fixture: ComponentFixture<DashboradPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DashboradPageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DashboradPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
