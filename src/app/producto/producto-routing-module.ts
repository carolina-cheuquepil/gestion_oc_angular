import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UomPage } from './pages/uom-page/uom-page';
import { MarcaPage } from './pages/marca-page/marca-page';
import { TipoProductoPage } from './pages/tipo-producto-page/tipo-producto-page';
import { ProductoPage } from './pages/producto-page/producto-page';

const routes: Routes = [
  {
    path: '',
    component: ProductoPage
  },
  {
    path: 'uom',
    component: UomPage
  },
  {
    path: 'marcas',
    component: MarcaPage
  },
  {
    path: 'tipos',
    component: TipoProductoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductoRoutingModule {}
