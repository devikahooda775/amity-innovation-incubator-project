import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Supported } from './components/supported/supported';
import { About } from './components/about/about';
import { Schemes } from './components/schemes/schemes';
import { Portfolio } from './components/portfolio/portfolio';
import { Partners } from './components/partners/partners';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { Stats } from './components/stats/stats';
import { EcosystemScroll } from './components/ecosystem-scroll/ecosystem-scroll';
import { FounderMessage } from './components/founder-message/founder-message';


@Component({
  selector: 'app-root',
  standalone: true,   // ✅ VERY IMPORTANT
  imports: [Navbar, Hero, About, Schemes, Portfolio, Partners, Contact, Footer, Stats, Supported, EcosystemScroll, FounderMessage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}