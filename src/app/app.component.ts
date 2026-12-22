import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { MessageComponent } from './message/message.component';
import { LocalStorageService } from './services/local-storage.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, MessageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  constructor(private localStorageService: LocalStorageService) {
    this.saveLastVisit();
    this.saveVisitCount();
  }

  private saveLastVisit(): void {
    const now = new Date();
    this.localStorageService.setItem('lastVisitDate', now.toString());
  }

  private saveVisitCount(): void {
    const savedCount = this.localStorageService.getItem<string>('visitCount');

    if (savedCount) {
      const newCount = Number(savedCount) + 1;
      this.localStorageService.setItem('visitCount', newCount.toString());
    } else {
      this.localStorageService.setItem('visitCount', '1');
    }
  }
}
