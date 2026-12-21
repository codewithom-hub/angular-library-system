import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SettingsPageComponent } from './components/settings-page/settings-page.component';
import { SettingsRoutingModule } from './settings-routing.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    SettingsPageComponent
  ],
  imports: [
    CommonModule,
     SettingsRoutingModule, 
     MatFormFieldModule, 
     MatInputModule,
     MatSelectModule,
     MatButtonModule,
     ReactiveFormsModule
  ]
})
export class SettingsModule { }
