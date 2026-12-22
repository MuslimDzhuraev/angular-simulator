import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from '../services/message.service';
import { MessageType } from '../models/message-type';

@Component({
  selector: 'app-hero',
  imports: [FormsModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  public location = '';
  public date = '';
  public participants = '';

  constructor(public messageService: MessageService) {}

  public onSearchClick(): void {
    this.messageService.showInfo('Поиск программы запущен');
  }
}
