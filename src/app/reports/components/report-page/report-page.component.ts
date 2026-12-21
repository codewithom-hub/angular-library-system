import { Component, inject } from '@angular/core';
import { LibraryServicesService } from '../../../services/library-services.service';

@Component({
  selector: 'app-report-page',
  templateUrl: './report-page.component.html',
  styleUrl: './report-page.component.scss'
})
export class ReportPageComponent {

  constructor(){ }
  private libraryService = inject(LibraryServicesService);
  
  totalBook = this.libraryService.booksData.length;
  totalMember = this.libraryService.membersData.length;


}
