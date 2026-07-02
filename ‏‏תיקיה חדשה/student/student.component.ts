import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [CommonModule, FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent {
  @Input() student: any = {}
  @Output() studentChange = new EventEmitter<any>()
  @Output() addstudentToParrent = new EventEmitter<any>();
  newName: string = ""
  newScore: number = 0
  newStudents: any = {}
  newStudent: any
  addStudent() {
    this.newStudent = { name: this.newName, score: this.newScore }
    this.addstudentToParrent.emit(this.newStudent)
  }

  newList() {
    this.studentChange.emit(this.newStudents)
  }


}
