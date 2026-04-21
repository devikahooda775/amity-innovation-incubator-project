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
      tag: '360° Ecosystem',
      title: 'Everything You Need.\nPeriod.',
      desc: 'We provide a combined ecosystem: Mentoring, HR, IPR protection, and Tech development. From co-working spaces to funding, we handle the friction so you can focus on the vision.',
      image: 'assets/images/frame1.jpg',
      cards: ['IPR', 'Mentors', 'HR', 'Funding']
    },
    {
      tag: 'Global Reach',
      title: 'Local Roots.\nGlobal Wings.',
      desc: 'With multiple centers and global hubs, we bridge the distance and support founders with deeper ecosystem access from anywhere.',
      image: 'assets/images/frame2.jpg',
      cards: ['Network', 'Support', 'Access', 'Growth']
    },
    {
      tag: 'The Legacy',
      title: 'Building the Future\nSince 2008',
      desc: 'Founded under visionary leadership, the incubator has evolved into a strong startup ecosystem backed by strategic institutional support.',
      image: 'assets/images/frame3.jpg',
      cards: ['Vision', 'Leadership', 'Scale', 'Impact']
    }
  ];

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