import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomePaginacaoExerciciosComponent } from './home-paginacao-exercicios.component';

describe('HomePaginacaoExerciciosComponent', () => {
  let component: HomePaginacaoExerciciosComponent;
  let fixture: ComponentFixture<HomePaginacaoExerciciosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HomePaginacaoExerciciosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HomePaginacaoExerciciosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
