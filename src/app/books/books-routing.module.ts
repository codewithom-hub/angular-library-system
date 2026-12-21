import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { BooksPageComponent } from './components/books-page/books-page.component';

const bookRoute:Routes = [
  {
    path:'',
    pathMatch:'full',
    component: BooksPageComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule, RouterModule.forChild(bookRoute)
  ]
})
export class BooksRoutingModule { }
