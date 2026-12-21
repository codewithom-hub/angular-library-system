import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LibraryServicesService } from '../../../services/library-services.service';

@Component({
  selector: 'app-side-bar-component',
  templateUrl: './side-bar-component.component.html',
  styleUrl: './side-bar-component.component.scss'
})
export class SideBarComponentComponent {

  constructor( private routes : Router){ }

  private titleService = inject(LibraryServicesService)

  newPageTitle = this.titleService.appTitle;

  isPageActive(routes:string){
    return this.routes.url === routes
  }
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
