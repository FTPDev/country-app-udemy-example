import { ComponentFixture, TestBed } from '@angular/core/testing';

import  Capital  from './capital';

describe('Capital', () => {
  let component: Capital;
  let fixture: ComponentFixture<Capital>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Capital]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Capital);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
