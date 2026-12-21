import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path:'',
    loadChildren:()=> import('./dashboard/dashboard.module').then(m =>m.DashboardModule)
  },
  {
    path:'books',
    loadChildren:()=> import('./books/books.module').then(m =>m.BooksModule)
  },
  {
    path:'members',
    loadChildren:()=> import('./members/members.module').then(m =>m.MembersModule)
  },
  {
    path:'borrow',
    loadChildren:()=> import('./borrow/borrow.module').then(m =>m.BorrowModule)
  },
  {
    path:'reports',
    loadChildren:()=> import('./reports/reports.module').then(m =>m.ReportsModule)
  },
  {
    path:'settings',
    loadChildren:()=> import('./settings/settings.module').then(m =>m.SettingsModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
