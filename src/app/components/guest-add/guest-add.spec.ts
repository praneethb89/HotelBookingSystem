import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestAdd } from './guest-add';

describe('GuestAdd', () => {
  let component: GuestAdd;
  let fixture: ComponentFixture<GuestAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GuestAdd],
    }).compileComponents();

    fixture = TestBed.createComponent(GuestAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
