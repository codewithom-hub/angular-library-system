import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { ReportPageComponent } from '../components/report-page/report-page.component';

const reportRoutes: Routes= [
  {
    path:'',
    pathMatch:'full',
    component:ReportPageComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule, RouterModule.forChild(reportRoutes)
  ]
})
export class ReportRoutingModule { }
