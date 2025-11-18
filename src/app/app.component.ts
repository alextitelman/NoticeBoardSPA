import { Component } from '@angular/core';
import { NoticeComponent } from './notice/notice.component';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [NoticeComponent]  
})
export class AppComponent {}

