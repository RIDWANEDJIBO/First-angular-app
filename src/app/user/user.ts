import { Component, EventEmitter, Input, Output, } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';
import { User as UserType } from './model';
import { Card } from "../shared/card/card";


const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length);



@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  
  @Input({required: true}) user!: UserType
  @Input({required: false}) selected!: boolean;
  @Output() select = new EventEmitter();

  get imagePath() {
    return `assets/users/${this.user?.avatar}`;
  }

  onSelectUser() {
    this.select.emit(this.user?.id);
  }

}
