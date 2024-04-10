import { Component } from '@angular/core';
import { NewsService } from './services/news.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent {

  constructor(private service:NewsService){}

  topNewsResult: any= [];
  ngOnInit(): void{
    this.service.topHeadLines().subscribe((result)=>{
      console.log(result);
      this.topNewsResult = result.articles;
      
    })
  }
}
