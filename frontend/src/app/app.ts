import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CodeReviewComponent } from './Component/code-review-component/code-review-component';

@Component({
  imports: [RouterOutlet, CodeReviewComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('frontend');
}
