import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-lesson2',
  imports: [FormsModule],
  templateUrl: './lesson2.component.html',
  styleUrl: './lesson2.component.css'
})
export class Lesson2Component {
  title:string="רשימת תלמידים כיתה ג"
  flag:boolean=false
  myNumber:number=5

name:string="יעל"

  ngAfterViewInit(): void {
    setInterval(()=> {
     this.title="רשימת תלמידים כיתה ד"
     this.myNumber=30
     this.flag=true
    }, 3000)
  }

  save(){

  alert(" ברוך הבא"+this.name)
  this.name=""
  }
  
}
