import { Routes } from '@angular/router';
import { MainLayout } from './layout/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: 'empresas',
        loadChildren: () =>
          import('./empresa/empresa-module').then(m => m.EmpresaModule)
      },
      {
        path: 'proveedores',
        loadChildren: () =>
          import('./proveedor/proveedor-module').then(m => m.ProveedorModule)
      },
      {
        path: 'catalogo',
        loadChildren: () =>
          import('./catalogo/catalogo-module').then(m => m.CatalogoModule)
      },
      {
        path: 'ordenes-compra',
        loadChildren: () =>
          import('./ordencompra/ordencompra-module').then(m => m.OrdencompraModule)
      },
      {
        path: 'productos',
        loadChildren: () =>
          import('./producto/producto-module').then(m => m.ProductoModule)
      }
    ]
  }
];
