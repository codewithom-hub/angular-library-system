import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { SideBarModule } from './side-bar/side-bar.module';
import { HeaderModule } from './header/header.module';
import { RouterOutlet } from '@angular/router';
import { AddbookComponent } from './dialogs/addbook/addbook.component';
import { AddmemberComponent } from './dialogs/addmember/addmember.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SideBarModule,
    HeaderModule,
    RouterOutlet,
    AddbookComponent,
    AddmemberComponent
  ],
  providers: [
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
