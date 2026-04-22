import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portfolio.html',
  styleUrl: './portfolio.css'
})
export class Portfolio {
  activeIndex = 0;

  slides = [
    { category: 'DeepTech', logos: ['assets/logos/logo1.png','assets/logos/logo2.png','assets/logos/logo3.png','assets/logos/logo4.png'] },
    { category: 'FinTech', logos: ['assets/logos/logo2.png','assets/logos/logo3.png','assets/logos/logo4.png'] },
    { category: 'Health Tech', logos: ['assets/logos/logo1.png','assets/logos/logo5.png','assets/logos/logo6.png'] },
    { category: 'AI', logos: ['assets/logos/logo3.png','assets/logos/logo4.png','assets/logos/logo6.png'] },
    { category: 'Ed Tech', logos: ['assets/logos/logo2.png','assets/logos/logo5.png','assets/logos/logo7.png'] },
    { category: 'Health & Wellness', logos: ['assets/logos/logo1.png','assets/logos/logo4.png','assets/logos/logo7.png'] }
  ];

  nextSlide() {
    this.activeIndex = (this.activeIndex + 1) % this.slides.length;
  }

  prevSlide() {
    this.activeIndex = (this.activeIndex - 1 + this.slides.length) % this.slides.length;
  }
}