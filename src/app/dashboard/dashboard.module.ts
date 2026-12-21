import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboradPageComponent } from './component/dashborad-page/dashborad-page.component';
import { DashboradRoutingModule } from './dashborad-routing.module';



@NgModule({
  declarations: [
    DashboradPageComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[
    DashboradRoutingModule
  ]
})
export class DashboardModule { }
