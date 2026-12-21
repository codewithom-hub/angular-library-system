import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MembersPageComponent } from './components/members-page/members-page.component';
import { MembersRoutingModule } from './members-routing.module';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input'; 
import { MatIconModule } from '@angular/material/icon';


@NgModule({
  declarations: [
    MembersPageComponent
  ],
  imports: [
    CommonModule,
    MatButtonModule,
    MatSelectModule,
    MatInputModule,
    MatIconModule
  ],
  exports:[
    MembersRoutingModule
  ]
})
export class MembersModule { }
