import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SideBarComponentComponent } from './components/side-bar-component/side-bar-component.component';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    SideBarComponentComponent
  ],
  imports: [
    CommonModule

  ],
  exports: [
    SideBarComponentComponent
  ]
})
export class SideBarModule { }
