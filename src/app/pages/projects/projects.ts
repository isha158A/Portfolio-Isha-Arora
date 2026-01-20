import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {

  projects = [
    {
      title: 'Portfolio',
      year: '2026',
      image: 'assets/port.png',
      
      tech: ['Angular', 'Typescript', 'HTML', 'CSS'],
      description:
       ' As a learner, I began my Angular journey by building a portfolio.',
    },
    {
      title: 'Beyond Bakes',
      year: '2024',
      image: 'assets/bakes.png',
      tech: ['HTML', 'CSS', 'PHP','SQL','JavaScript'],
      description:
        'Beyond Bakes is a feature-rich website built with multiple modules, including Contact, Feedback, and Account management, demonstrating complete user interaction workflows..',
    },
    
  ];
}
