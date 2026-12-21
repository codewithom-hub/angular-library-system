import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LibraryServicesService {


  constructor() { }

  appTitle = 'Pageurn';

  changeTitle(title:string){
     this.appTitle = title
  }
  
  coverImage: string[] = [
    './covers/clean-code.svg',
    './covers/angular-action.svg',
    './covers/design-patterns.svg',
    './covers/refactoring.svg',
  ]

  //Books Data
  booksData = [
    {
      id: 1,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      category: 'Programming',
      isbn: '9780132350884',
      status: 'Available',
      cover: './covers/clean-code.svg'
    },
    {
      id: 2,
      title: 'Angular in Action',
      author: 'Jeremy M. Fain',
      category: 'Web Development',
      isbn: '9781617293313',
      status: 'Issued',
      cover: './covers/angular-action.svg'
    },
    {
      id: 3,
      title: 'Design Patterns',
      author: 'Erich Gamma',
      category: 'Software Design',
      isbn: '9780201633610',
      status: 'Available',
      cover: './covers/design-patterns.svg'
    },
    {
      id: 4,
      title: 'Refactoring',
      author: 'Martin Fowler',
      category: 'Programming',
      isbn: '9780134757599',
      status: 'Available',
      cover: './covers/refactoring.svg'
    },
    {
      id: 5,
      title: 'Deep Work',
      author: 'Cal Newport',
      category: 'Personal Growth',
      isbn: '9781455586691',
      status: 'Available',
      cover: './covers/design-patterns.svg'
    }
  ];
  getBooks() {
    return this.booksData;
  }
  addBook(book: any) {
    const rondomIndex = Math.floor(Math.random() * this.coverImage.length)
    const randomCover = this.coverImage[rondomIndex]

    const newBook = {
      ...book,
      cover: randomCover
    };

    this.booksData.push(newBook);
  }


  //Members Data
  membersData = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      membership: 'Student',
      status: 'Active'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      email: 'priya@example.com',
      membership: 'Student',
      status: 'Faculty'
    },
    {
      id: 3,
      name: 'Rahul Verma',
      email: 'rahul@example.com',
      membership: 'Student',
      status: 'Active'
    },
    {
      id: 4,
      name: 'Sneha Patel',
      email: 'sneha@example.com',
      membership: 'Student',
      status: 'Active'
    }
  ]
  getMembers() {
    return this.membersData;
  }


  addMember(member: any) {
    this.membersData.push(member);
  }
}
