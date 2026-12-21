import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LibraryServicesService } from '../../../services/library-services.service';

@Component({
  selector: 'app-dashborad-page',
  templateUrl: './dashborad-page.component.html',
  styleUrl: './dashborad-page.component.scss'
})
export class DashboradPageComponent {

  constructor(private routes: Router){ }
  private bookService = inject(LibraryServicesService);
  private memberService = inject(LibraryServicesService);

  totalBook = this.bookService.booksData.length;
  totalMember = this.memberService.membersData.length;

  goToDashboard(){
    this.routes.navigate([''])
  }
  goToBooks(){
    this.routes.navigate(['books'])
  }
  goToMembers(){
    this.routes.navigate(['members'])
  }
  goToBorrow(){
    this.routes.navigate(['borrow'])
  }
  goToReports(){
    this.routes.navigate(['reports'])
  }
  goToSettings(){
    this.routes.navigate(['settings'])
  }

}
