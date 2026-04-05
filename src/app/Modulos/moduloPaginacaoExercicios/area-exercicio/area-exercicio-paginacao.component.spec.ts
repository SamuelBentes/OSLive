import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AreaExercicioPaginacaoComponent } from './area-exercicio-paginacao.component';

describe('AreaExercicioPaginacaoComponent', () => {
  let component: AreaExercicioPaginacaoComponent;
  let fixture: ComponentFixture<AreaExercicioPaginacaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AreaExercicioPaginacaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AreaExercicioPaginacaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
