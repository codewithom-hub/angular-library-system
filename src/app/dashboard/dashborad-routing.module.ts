import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { DashboradPageComponent } from './component/dashborad-page/dashborad-page.component';

const dashboardRoute:Routes =[
  {
    path:'',
    pathMatch:'full',
    component:DashboradPageComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule, RouterModule.forChild(dashboardRoute)
  ]
})
export class DashboradRoutingModule { }
