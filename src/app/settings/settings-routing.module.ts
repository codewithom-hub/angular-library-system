import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { SettingsPageComponent } from './components/settings-page/settings-page.component';

const settingRoutes:Routes =[
  {
    path:'',
    pathMatch:'full',
    component:SettingsPageComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule, RouterModule.forChild(settingRoutes)
  ]
})
export class SettingsRoutingModule { }
