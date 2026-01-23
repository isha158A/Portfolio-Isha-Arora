import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
    standalone:true,
  imports: [CommonModule,RouterLink,RouterModule,RouterLinkActive, ],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {

}
