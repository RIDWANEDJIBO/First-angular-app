import { Component, inject, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import {Task as TaskType} from './model';
import { Card } from "../../shared/card/card";
import { TasksService } from '../tasks.Service';


@Component({
  selector: 'app-task',
  imports: [Card, DatePipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  @Input() task!: TaskType;
  private tasksService = inject(TasksService);

  onCompleteTask() {
    this.tasksService.removeTask(this.task.id);
  }
}
