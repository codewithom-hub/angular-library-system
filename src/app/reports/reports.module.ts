import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportPageComponent } from './components/report-page/report-page.component';
import { ReportRoutingModule } from './report-routing/report-routing.module';



@NgModule({
  declarations: [
    ReportPageComponent
  ],
  imports: [
    CommonModule
  ],
  exports:[
    ReportRoutingModule
  ]
})
export class ReportsModule { }
