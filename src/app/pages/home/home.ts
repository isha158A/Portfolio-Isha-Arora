import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone:true,
  imports: [RouterLinkActive,RouterModule,RouterLink, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  
})
export class Home {

}
