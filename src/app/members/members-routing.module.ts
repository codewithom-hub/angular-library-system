import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { MembersPageComponent } from './components/members-page/members-page.component';

const memberRoutes: Routes =[
  {
    path:'',
    pathMatch:'full',
    component: MembersPageComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule, RouterModule.forChild(memberRoutes)
  ]
})
export class MembersRoutingModule { }
