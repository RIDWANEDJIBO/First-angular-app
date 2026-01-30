import { Component, Input } from '@angular/core';
import { DUMMY_USERS } from '../dummy-users';
import { Task } from "./task/task";
import { NewTask } from "./new-task/new-task";
import { NewTaskData } from './task/model';
import { TasksService } from './tasks.Service';

@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
  @Input({required: true}) userId!: string
  @Input({required: true}) name!: string;
  isAddingTask = false;
  private tasksService;

  constructor(tasksService: TasksService) {
    this.tasksService = tasksService;
  }

  

  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId);
  }

  
  onStartAddTask() {
    this.isAddingTask = true;
  }

  onCloseAddTask() {
    this.isAddingTask = false;
  }

}



