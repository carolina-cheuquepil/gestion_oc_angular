import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrdenCompraPage } from './pages/orden-compra-page/orden-compra-page';
import { OrdenCompraForm } from './pages/orden-compra-form/orden-compra-form';
import { OrdenCompraEdit } from './pages/orden-compra-edit/orden-compra-edit';
import { OrdenCompraItemsPage } from './pages/orden-compra-items-page/orden-compra-items-page';

const routes: Routes = [
  {
    path: '',
    component: OrdenCompraPage
  },
  {
    path: 'nueva',
    component: OrdenCompraForm
  },
  {
    path: ':id/editar',
    component: OrdenCompraEdit
  },
  {
    path: ':ocId/items',
    component: OrdenCompraItemsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OrdencompraRoutingModule {}
