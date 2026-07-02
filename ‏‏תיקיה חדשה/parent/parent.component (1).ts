import { Component } from '@angular/core';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {

  myName: string = "Michal"


  itemFromChild: string = ""


  func2(item: string) {
    this.itemFromChild = item

    this.myName = "Ester"

  }
}
