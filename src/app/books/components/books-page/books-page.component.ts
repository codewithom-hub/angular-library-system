import { Component, inject } from '@angular/core';
import { LibraryServicesService } from '../../../services/library-services.service';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { AddbookComponent } from '../../../dialogs/addbook/addbook.component';

@Component({
  selector: 'app-books-page',
  templateUrl: './books-page.component.html',
  styleUrl: './books-page.component.scss'
})
export class BooksPageComponent {

  constructor(public dialog: MatDialog) { }
  private bookservice = inject(LibraryServicesService);

  //book management code
  bookDetail = this.bookservice.getBooks();

  //dialog code
  openDialog() {
    const dialogRef = this.dialog.open(AddbookComponent, { disableClose: true });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.bookservice.addBook(result)
      }
    });
  }
}
