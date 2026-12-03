import { Component, signal, OnInit, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { DecimalPipe, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);

  // Stats with animated counters
  jobCount = signal(0);
  companyCount = signal(0);
  userCount = signal(0);
  hireRate = signal(0);

  private scrollHandler = () => {
    this.isScrolled.set(window.scrollY > 50);
  };

  categories = [
    { name: 'Software Engineering', icon: 'code', count: '4,200+', color: '#667eea' },
    { name: 'Product Design', icon: 'design', count: '1,800+', color: '#f093fb' },
    { name: 'Data Science', icon: 'data', count: '2,100+', color: '#00d4ff' },
    { name: 'DevOps & Cloud', icon: 'cloud', count: '1,500+', color: '#00c897' },
    { name: 'Product Management', icon: 'product', count: '980+', color: '#ff8a50' },
    { name: 'Cybersecurity', icon: 'security', count: '750+', color: '#ff4d6a' },
  ];

  featuredJobs = [
    {
      title: 'Senior Frontend Engineer',
      company: 'Stripe',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$180k – $250k',
      tags: ['React', 'TypeScript', 'GraphQL'],
      posted: '2d ago',
      logo: 'S',
      logoColor: '#635bff',
    },
    {
      title: 'Staff Backend Developer',
      company: 'Spotify',
      location: 'Remote (US)',
      type: 'Full-time',
      salary: '$200k – $280k',
      tags: ['Java', 'Microservices', 'Kubernetes'],
      posted: '1d ago',
      logo: 'S',
      logoColor: '#1db954',
    },
    {
      title: 'ML Engineer',
      company: 'OpenAI',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$250k – $370k',
      tags: ['Python', 'PyTorch', 'LLMs'],
      posted: '3h ago',
      logo: 'O',
      logoColor: '#10a37f',
    },
    {
      title: 'Product Designer',
      company: 'Figma',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$160k – $220k',
      tags: ['UI/UX', 'Design Systems', 'Prototyping'],
      posted: '5h ago',
      logo: 'F',
      logoColor: '#a259ff',
    },
    {
      title: 'Cloud Architect',
      company: 'Datadog',
      location: 'Remote (Global)',
      type: 'Full-time',
      salary: '$190k – $260k',
      tags: ['AWS', 'Terraform', 'Go'],
      posted: '1d ago',
      logo: 'D',
      logoColor: '#632ca6',
    },
    {
      title: 'iOS Engineer',
      company: 'Airbnb',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$170k – $240k',
      tags: ['Swift', 'SwiftUI', 'Core Data'],
      posted: '4h ago',
      logo: 'A',
      logoColor: '#ff5a5f',
    },
  ];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      window.addEventListener('scroll', this.scrollHandler, { passive: true });
      this.animateCounters();
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      window.removeEventListener('scroll', this.scrollHandler);
    }
  }

  toggleMobileMenu() {
    this.mobileMenuOpen.update(v => !v);
  }

  private animateCounters() {
    this.countUp(this.jobCount, 12000, 2000);
    this.countUp(this.companyCount, 3500, 2000);
    this.countUp(this.userCount, 85000, 2000);
    this.countUp(this.hireRate, 98, 2000);
  }

  private countUp(sig: ReturnType<typeof signal<number>>, target: number, duration: number) {
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      sig.set(Math.floor(eased * target));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };
    requestAnimationFrame(step);
  }
}
