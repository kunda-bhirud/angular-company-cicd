import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewsService {

  constructor(private http: HttpClient) { }

newsApi= 'https://newsapi.org/v2/top-headlines?country=in&apiKey=4b729cff67434f8999197817da8d7b68';

topHeadLines():Observable<any>{
  return this.http.get(this.newsApi);
}
}
