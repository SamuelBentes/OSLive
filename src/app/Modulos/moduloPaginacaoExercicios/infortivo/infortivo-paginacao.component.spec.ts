import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfortivoPaginacaoComponent } from './infortivo-paginacao.component';

describe('InfortivoPaginacaoComponent', () => {
  let component: InfortivoPaginacaoComponent;
  let fixture: ComponentFixture<InfortivoPaginacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InfortivoPaginacaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfortivoPaginacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
