import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentComponent } from '../student/student.component';

@Component({
  selector: 'app-lesson4',
  imports: [CommonModule, FormsModule, StudentComponent],
  templateUrl: './lesson4.component.html',
  styleUrl: './lesson4.component.css'
})
export class Lesson4Component {

  scoreMichael: number = 100;
  scoreDavid: number = 88


  classScore: number[] = [100, 96, 80, 88, 78]


  students: any[] = [
    { name: "Tamar", score: 20 }
    , { name: "Yael", score: 100 },
    { name: "Michal", score: 80 }]


    changeName(){
      this.students[0].name="Noa"
    }

    newStudent(newStudent:any,ind:number){
      this.students[ind]=newStudent
    }

    newList(list:any){
      this.students=list
    }
}
