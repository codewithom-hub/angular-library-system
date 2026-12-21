import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MembersPageComponent } from '../../members/components/members-page/members-page.component';

@Component({
  standalone: true,
  selector: 'app-addmember',
  templateUrl: './addmember.component.html',
  styleUrl: './addmember.component.scss',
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
export class AddmemberComponent {

  constructor() { }
  private fb = inject(FormBuilder);
  public dialogmemRef = inject(MatDialogRef<MembersPageComponent>);

  addMemberForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    membership: ['Student'],
    status: ['Active']
  })

  saveForm() {
    this.dialogmemRef.close(this.addMemberForm.value);
  }
  cancelFrom() {
    this.dialogmemRef.close();
  }
}

