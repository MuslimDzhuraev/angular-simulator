import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MessageService } from '../services/message.service';

interface INavLink {
  label: string;
  path: string;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [DatePipe, RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit, OnDestroy {
  public companyName: string = 'РумТибет';
  public currentDate: Date = new Date();
  public count: number = 0;
  public isTimerVisible: boolean = true;

  public navLinks: INavLink[] = [
    { label: 'Главная', path: '/' },
    { label: 'Пользователи', path: '/users' },
  ];

  private timerId: any;
  public messageService: MessageService = inject(MessageService);

  constructor() {}

  public ngOnInit(): void {
    this.timerId = setInterval(() => {
      this.currentDate = new Date();
    }, 1000);
  }

  public ngOnDestroy(): void {
    clearInterval(this.timerId);
  }

  public increment(): void {
    this.count++;
  }

  public decrement(): void {
    if (this.count > 0) {
      this.count--;
    }
  }

  public toggleView(): void {
    this.isTimerVisible = !this.isTimerVisible;
  }

  public onConsultationClick(): void {
    this.messageService.showSuccess('Заявка на консультацию отправлена!');
  }
}
