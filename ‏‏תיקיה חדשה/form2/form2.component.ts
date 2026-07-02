import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DataService } from '../services/dataService.service';

@Component({
  selector: 'app-form2',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './form2.component.html',
  styleUrl: './form2.component.css'
})
export class Form2Component {


  constructor(private dataService: DataService) {

  }
  form = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    age: new FormControl(0, [Validators.min(0), Validators.max(120)]),
    password: new FormControl('', [Validators.required]),
    password2: new FormControl('', [Validators.required])

  })

  data: string[] = []




  ngOnInit() {
    this.data = this.dataService.gatAllData()
  }
}
