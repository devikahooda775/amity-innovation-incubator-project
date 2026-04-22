import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ecosystem-scroll',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ecosystem-scroll.html',
  styleUrl: './ecosystem-scroll.css'
})
export class EcosystemScroll {
  activeIndex = 0;

 frames = [
  {
    type: 'stats',
    tag: 'The Legacy',
    title: 'Building the Future\nSince 2008',
    desc: "Founded under the visionary leadership of Dr. Aseem Chauhan, we've transformed from a launchpad into India's premier startup ecosystem. Backed by DST and NITI Aayog, we don't just host ideas; we build empires.",
    accent: '#9cc63b',
    image: 'assets/images/frame1.png',
    statCards: [
      { value: '17+', label: 'Years of experience' },
      { value: '1000+', label: 'Ventures supported' }
    ]
  },
  {
    type: 'cards',
    tag: '360° Ecosystem',
    title: 'Everything You Need.\nPeriod.',
    desc: 'We provide a combined ecosystem: Mentoring, HR, IPR protection, and Tech development. From co-working spaces to funding, we handle the friction so you can focus on the vision.',
    accent: '#159fe8',
    image: 'assets/images/frame2.png',
    cards: ['IPR', 'Mentors', 'HR', 'Funding']
  },
  {
    type: 'map',
    tag: 'Global Reach',
    title: 'Local Roots. Global\nWings.',
    desc: 'With 18 centers across India and 7 global hubs, we bridge the distance. Our Virtual Incubation Program removes geographical barriers, giving you access to global facilities and business reviews from anywhere.',
    accent: '#ef2b2d',
    image: 'assets/images/frame3.png',
    mapLabels: [
      '18 Indian centers',
      '7 Global hubs'
    ]
  }
];

  goToSlide(index: number) {
    this.activeIndex = index;
  }

  @HostListener('window:scroll', [])
  onScroll() {
    const section = document.getElementById('eco-scroll');
    if (!section) return;

    const rect = section.getBoundingClientRect();
    const totalHeight = section.offsetHeight;
    const screenHeight = window.innerHeight;

    if (rect.top <= 0 && rect.bottom >= screenHeight) {
      const progress = Math.abs(rect.top) / (totalHeight - screenHeight);
      const index = Math.floor(progress * this.frames.length);
      this.activeIndex = Math.min(index, this.frames.length - 1);
    } else if (rect.top > 0) {
      this.activeIndex = 0;
    } else if (rect.bottom < screenHeight) {
      this.activeIndex = this.frames.length - 1;
    }
  }
}