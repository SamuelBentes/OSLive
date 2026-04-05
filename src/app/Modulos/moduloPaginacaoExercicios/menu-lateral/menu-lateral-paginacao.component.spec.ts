import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuLateralPaginacaoComponent } from './menu-lateral-paginacao.component';

describe('MenuLateralPaginacaoComponent', () => {
  let component: MenuLateralPaginacaoComponent;
  let fixture: ComponentFixture<MenuLateralPaginacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuLateralPaginacaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuLateralPaginacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
