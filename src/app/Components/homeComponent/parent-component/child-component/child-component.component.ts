// src/app/child/child.component.ts
import { Component, Input } from '@angular/core';
// import { ImageService } from '../image.service';

@Component({
  selector: 'app-child',
  templateUrl: './child-component.component.html',
  styleUrls: ['./child-component.component.css']
})
export class ChildComponent{
  @Input() image: any;
  @Input() imageUrl: string = '';
  @Input() name: string = '';
images: any;
}
