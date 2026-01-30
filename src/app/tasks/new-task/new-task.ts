import { Component, EventEmitter, inject, Input, Output, } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TasksService } from '../tasks.Service';
@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Output() cancel = new EventEmitter<void>();
  @Input({required: true}) userId!: string;
  private tasksService = inject(TasksService);
  
  enteredTitle = '';
  enteredSummary = '';
  enteredDueDate = '';

  onSubmit() {
    const newTask = {
      title: this.enteredTitle,
      summary: this.enteredSummary,
      dueDate: this.enteredDueDate,
    };
    this.tasksService.addTask(newTask, this.userId);
    this.onClose();
  }

  onClose() {
    this.cancel.emit();
  }

}
