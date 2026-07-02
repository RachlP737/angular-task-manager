import { Component, Input, input } from '@angular/core';
import { student } from '../models/student.model';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
@Input() myStudent:student=    { firstName:"", lastName: "", scores: [] }

}
