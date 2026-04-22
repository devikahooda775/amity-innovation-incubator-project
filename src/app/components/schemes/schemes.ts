import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-schemes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './schemes.html',
  styleUrl: './schemes.css'
})
export class Schemes {
  schemes = [
    {
      title: 'SAMRIDH 1.0',
      text: 'Acceleration + matching capital program helping tech startups scale with mentorship, investor access, and market linkages.'
    },
    {
      title: 'SAMRIDH 2.0',
      text: 'Expanded SAMRIDH with higher scale focus, stronger global access, and deeper ecosystem support for growth-stage startups.'
    },
    {
      title: 'Startup India Seed Fund Scheme',
      text: 'Government-backed early-stage funding for validation, prototyping, and market entry via a nationwide incubator network.'
    },
    {
      title: 'NIDHI SSP',
      text: 'Incubator-led seed funding bridging innovation to commercialization, with shared success model ensuring long-term incubator sustainability.'
    },
    {
      title: 'Atal Innovation Mission Seed Fund',
      text: 'NITI Aayog-backed funding via AICs supporting prototypes, market entry, and scaling with strong ecosystem backing.'
    },
    {
      title: 'TIDE 2.0',
      text: 'MeitY-led deep-tech support for IP-driven startups in AI, IoT, and electronics with funding, infra, and mentorship.'
    }
  ];
}