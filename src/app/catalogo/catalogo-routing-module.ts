import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CatalogoPage } from './pages/catalogo-page/catalogo-page';
import { ConceptoGastoPage } from './pages/concepto-gasto-page/concepto-gasto-page';
import { CuentaContablePage } from './pages/cuenta-contable-page/cuenta-contable-page';
import { ContactoPage } from './pages/contacto-page/contacto-page';

const routes: Routes = [
  {
    path: '',
    component: CatalogoPage
  },
  {
    path: 'conceptos-gasto',
    component: ConceptoGastoPage
  },
  {
    path: 'cuentas-contables',
    component: CuentaContablePage
  },
  {
    path: 'contactos',
    component: ContactoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CatalogoRoutingModule {}
