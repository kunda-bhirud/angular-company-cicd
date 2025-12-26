import { Component, OnInit } from '@angular/core';
import { NewsService } from './services/news.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent implements OnInit {

  // Hardcoded sample data for topNewsResult
  topNewsResult = [
    {
      title: "News Title 1",
      description: "This is a brief description of the news article...",
      content: "This is the full content of the news article. It contains detailed information about the topic.",
      urlToImage: "https://tse2.mm.bing.net/th?id=OIP.2xP22LAz3BOlyKJxDN3nLgHaFW&pid=Api&P=0&h=180",
      showFullText: false  // This flag will control whether the full text is shown
    },
    {
      title: "News Title 2",
      description: "This is a brief description of the news article...",
      content: "This is the full content of the news article. It contains detailed information about the topic.",
      urlToImage: "https://wallpaperheart.com/wp-content/uploads/2018/05/Australia-Cricket-Team-Wallpapers-14.jpg",
      showFullText: false
    },
    {
      title: "News Title 3",
      description: "This is a brief description of the news article...",
      content: "This is the full content of the news article. It contains detailed information about the topic.",
      urlToImage: "https://tse2.mm.bing.net/th?id=OIP.l5HNt3XzeEOUEDFQN27odwHaE0&pid=Api&P=0&h=180",
      showFullText: false
    },
    {
      title: "News Title 4",
      description: "This is a brief description of the news article...",
      content: "This is the full content of the news article. It contains detailed information about the topic.",
      urlToImage: "https://wallpapercave.com/wp/wp1862707.jpg",
      showFullText: false
    },
  ];

  constructor(private service: NewsService) {}

  ngOnInit(): void {}

  // Toggle full text visibility
  toggleFullText(headline: any) {
    headline.showFullText = !headline.showFullText;
  }
}
