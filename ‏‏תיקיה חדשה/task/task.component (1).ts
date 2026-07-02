import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { List } from '../models/list.model';
import { ParentComponent } from '../parent/parent.component';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [FormsModule, CommonModule,ParentComponent],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})

export class TaskComponent {
  name = 'שרי';

  tasks: List[] = [
    {
      title: 'לעשות שעורי בית ',
      description: 'לסיים את השעורי בית באנגולר',
      dueDate: new Date('2026-04-22'),
      isComplete: false,
    },
    {
      title: 'להתארגן לסמינר',
      description: 'לקחת דברים',
      dueDate: new Date('2026-04-22'),
      isComplete: true,
    },
  ];

  toggleTask(task: List) {
    task.isComplete = !task.isComplete;
  }


  currenttask = '';
  savetask = '';

  saveTask() {
    this.savetask = this.currenttask;
    this.currenttask = '';
  }
}


