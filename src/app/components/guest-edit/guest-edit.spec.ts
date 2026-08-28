import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GuestEdit } from './guest-edit';

describe('GuestEdit', () => {
  let component: GuestEdit;
  let fixture: ComponentFixture<GuestEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GuestEdit],
    }).compileComponents();

    fixture = TestBed.createComponent(GuestEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
