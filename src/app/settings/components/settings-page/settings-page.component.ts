import { Component, inject } from '@angular/core';
import { LibraryServicesService } from '../../../services/library-services.service';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-settings-page',
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.scss'
})
export class SettingsPageComponent {

  constructor() { }
  private pageTitle = inject(LibraryServicesService)
  public fb = inject(FormBuilder)

  // newPageTitle = this.pageTitle.appTitle;
  get newPageTitle() {
    return this.pageTitle.appTitle;
  }

  getpageTitle = this.fb.group({
    title: ['PageTurn']
  });

  saveTitle() {
    const updatedTitle = this.getpageTitle.get('title')?.value;

    if (updatedTitle) {
      this.pageTitle.changeTitle(updatedTitle);
    }
  }

}
