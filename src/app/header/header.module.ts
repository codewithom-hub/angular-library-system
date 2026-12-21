import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderSectionComponent } from './components/header-section/header-section.component';

@NgModule({
  declarations: [
    HeaderSectionComponent
  ],
  imports: [
    CommonModule
  ],
  exports: [
    HeaderSectionComponent
  ]
})
export class HeaderModule { }
