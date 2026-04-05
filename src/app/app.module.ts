import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { MenuLateralPaginacaoComponent } from './Modulos/moduloPaginacaoExercicios/menu-lateral/menu-lateral-paginacao.component';
import { AreaExercicioPaginacaoComponent } from './Modulos/moduloPaginacaoExercicios/area-exercicio/area-exercicio-paginacao.component';
import { HomePaginacaoExerciciosComponent } from './Modulos/moduloPaginacaoExercicios/home-paginacao-exercicios/home-paginacao-exercicios.component';
import { PaginaVitimaPaginacaoComponent } from './Modulos/moduloPaginacaoExercicios/pagina-vitima/pagina-vitima-paginacao.component';


import { HomeProjectComponent } from './pages/home-project/home-project.component';
import { InfortivoPaginacaoComponent } from './Modulos/moduloPaginacaoExercicios/infortivo/infortivo-paginacao.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent,

    MenuLateralPaginacaoComponent,
    AreaExercicioPaginacaoComponent,
    HomePaginacaoExerciciosComponent,
    PaginaVitimaPaginacaoComponent,
    HomeProjectComponent,
    InfortivoPaginacaoComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    MatSnackBarModule,
    BrowserAnimationsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
