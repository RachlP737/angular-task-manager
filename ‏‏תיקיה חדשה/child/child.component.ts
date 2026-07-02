import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChange } from '@angular/core';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  @Input() name: string = "FIGA"

  @Output() nameChange = new EventEmitter<string>()

  @Output() itemSelected = new EventEmitter<string>()

  items: string[] = ["תפוז", "תפוח", "בננה"]
  sum: number = 0

  ngOnChanges(changes: SimpleChange) {
    if (changes[]) {
      alert("firstChange")
    }
    this.name=changes.previousValue
    this.sum++
  }



  func(item: string) {
    this.itemSelected.emit(item)
  }


  func4() {
    this.nameChange.emit("Noa")
  }


}
