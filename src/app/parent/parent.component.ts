import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';
import { student } from '../models/student.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent,CommonModule],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {

  students: student[] = [
    { firstName: "נועה", lastName: "כהן", scores: [96, 88, 94] },
    { firstName: "חוה", lastName: "לוי", scores: [75, 80,] },
    { firstName: "אפרת", lastName: "יום טוב", scores: [100, 90, 97] }

  ]
}
