import { Component, inject } from '@angular/core';
import { LibraryServicesService } from '../../../services/library-services.service';

@Component({
  selector: 'app-borrow-page',
  templateUrl: './borrow-page.component.html',
  styleUrl: './borrow-page.component.scss'
})
export class BorrowPageComponent {

  constructor(){ }
  private libraryService = inject(LibraryServicesService);
  
  bookDetail = this.libraryService.booksData;
  memberDetail = this.libraryService.membersData;

}
