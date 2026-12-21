import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BorrowPageComponent } from './components/borrow-page/borrow-page.component';
import { BorrowRoutingModule } from './borrow-routing.module';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import {MatFormFieldModule} from '@angular/material/form-field';
import {provideNativeDateAdapter} from '@angular/material/core';

@NgModule({
  declarations: [
    BorrowPageComponent
  ],
  providers: [provideNativeDateAdapter()],
  imports: [
    CommonModule,
    MatSelectModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatFormFieldModule
  ],
  exports:[
    BorrowRoutingModule
  ]
})
export class BorrowModule { }
