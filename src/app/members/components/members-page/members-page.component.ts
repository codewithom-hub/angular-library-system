import { Component, inject } from '@angular/core';
import { LibraryServicesService } from '../../../services/library-services.service';
import { MatDialog } from '@angular/material/dialog';
import { AddmemberComponent } from '../../../dialogs/addmember/addmember.component';

@Component({
  selector: 'app-members-page',
  templateUrl: './members-page.component.html',
  styleUrl: './members-page.component.scss'
})
export class MembersPageComponent {
  
  constructor(){}
  private dialog = inject(MatDialog)
  private membersService = inject(LibraryServicesService);
  membersDetail = this.membersService.getMembers()


  openDialog(){

    const dialogmemRef = this.dialog.open(AddmemberComponent, { disableClose: true });

    dialogmemRef.afterClosed().subscribe(result => {
      if (result) {
        this.membersService.addMember(result)
      }
    });
  }

}
