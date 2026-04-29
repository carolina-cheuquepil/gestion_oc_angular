import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProveedorRoutingModule } from './proveedor-routing-module';
import { ProveedorPage } from './pages/proveedor-page/proveedor-page';

@NgModule({
  declarations: [],
  imports: [CommonModule,  ProveedorRoutingModule, ProveedorPage],
})

export class ProveedorModule {}
