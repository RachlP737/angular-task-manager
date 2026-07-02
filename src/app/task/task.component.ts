import { Component } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';
import { ParentComponent } from '../parent/parent.component';

@Component({
  selector: 'app-task',
  imports: [FormsModule, CommonModule,ParentComponent],
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  title: string = "לוח משימות"
  myNumber: number = 12
  flag: boolean = false
  firstName: string = ""
  ind: number = 0;
  score1: number = 90
  score2: number = 100
  myColor: string = ""

  students: any[] = [
    { name: "Tamar", score: 90 }
    , { name: "Yael", score: 100 },
    { name: "Michal", score: 80 }]

  colors: string[] = ["red", "green", "pink"]
  save() {
    alert("נרשמת בהצלחה!" + this.firstName)
    this.myNumber = 40
    this.firstName = ""
  }
 repeat(){
  // setTimeout(function(){
  //   this.myColor=this.colors[this.ind]
  //   repeat();
  // }, 5000);
};


}
