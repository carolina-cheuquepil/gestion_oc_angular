import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ProveedorPage } from './pages/proveedor-page/proveedor-page';

const routes: Routes = [
  {
    path: '',
    component: ProveedorPage
  }
];

@NgModule({
  declarations: [],
  imports: [CommonModule, RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProveedorRoutingModule {}
