import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Routes } from '@angular/router';
import { BooksPageComponent } from '../books/components/books-page/books-page.component';
import { BorrowPageComponent } from './components/borrow-page/borrow-page.component';

const borrowRoutes: Routes = [
  {
    path:'',
    pathMatch:'full',
    component:BorrowPageComponent
  }
]

@NgModule({
  declarations: [],
  imports: [
    CommonModule, RouterModule.forChild(borrowRoutes)
  ]
})
export class BorrowRoutingModule { }
