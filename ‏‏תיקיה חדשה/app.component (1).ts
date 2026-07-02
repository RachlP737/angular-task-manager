import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Lesson1Component } from './lesson1/lesson1.component';
import { Lesson2Component } from './lesson2/lesson2.component';
import { Lesson4Component } from './lesson4/lesson4.component';
import { Form2Component } from './form2/form2.component';

@Component({
  selector: 'app-root',
  imports: [Lesson2Component, Lesson4Component,Form2Component],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'test';

}
