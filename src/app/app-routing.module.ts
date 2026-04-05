import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePaginacaoExerciciosComponent } from './Modulos/moduloPaginacaoExercicios/home-paginacao-exercicios/home-paginacao-exercicios.component';
import { HomeProjectComponent } from './pages/home-project/home-project.component';

const routes: Routes = [
  { path: "", component: HomeProjectComponent, pathMatch: 'full' },
  { path: "PaginacaoExercicios", component: HomePaginacaoExerciciosComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
