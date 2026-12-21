import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle
} from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { BooksPageComponent } from '../../books/components/books-page/books-page.component';

@Component({
  standalone: true,
  selector: 'app-addbook',
  templateUrl: './addbook.component.html',
  styleUrl: './addbook.component.scss',
  imports: [
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatSelectModule,
    MatDialogModule
  ]
})
export class AddbookComponent {

  constructor() { }
  private fb = inject(FormBuilder);
  public dialogRef = inject(MatDialogRef<BooksPageComponent>);

  addBookForm = this.fb.group({
    title: ['', Validators.required],
    author: ['', Validators.required],
    category: ['Programming'],
    isbn: ['9780132350884', Validators.required]
  })

  saveForm() {
    this.dialogRef.close(this.addBookForm.value);
  }
  cancelFrom() {
    this.dialogRef.close();
  }
}


