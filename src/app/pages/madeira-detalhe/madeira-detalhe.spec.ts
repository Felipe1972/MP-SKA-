import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MadeiraDetalhe } from './madeira-detalhe';

describe('MadeiraDetalhe', () => {
  let component: MadeiraDetalhe;
  let fixture: ComponentFixture<MadeiraDetalhe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MadeiraDetalhe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MadeiraDetalhe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
