import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { Home } from "./pages/home/home";
import { Education } from "./pages/education/education";
import { Skills } from "./pages/skills/skills";
import { Navbar } from "./pages/navbar/navbar";
import { Contact } from "./pages/contact/contact";
import { Footer } from "./pages/footer/footer";

@Component({
  selector: 'app-root',
  standalone:true,
  imports: [RouterOutlet, Home, Education, Skills, Navbar, Contact, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 /* protected readonly title = signal('pc');*/
}
