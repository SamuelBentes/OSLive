import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaginaVitimaPaginacaoComponent } from './pagina-vitima-paginacao.component';

describe('PaginaVitimaPaginacaoComponent', () => {
  let component: PaginaVitimaPaginacaoComponent;
  let fixture: ComponentFixture<PaginaVitimaPaginacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PaginaVitimaPaginacaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaginaVitimaPaginacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
