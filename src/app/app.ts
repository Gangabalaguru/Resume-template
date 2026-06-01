import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Objective } from './objective/objective';
import { Education } from './education/education';
import { Strengths } from './strengths/strengths';
import { PersonalDetails } from './personal-details/personal-details';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header,Objective,Education,Strengths,PersonalDetails],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app');
}
