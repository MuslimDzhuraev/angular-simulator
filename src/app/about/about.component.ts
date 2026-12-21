import { Component, inject } from '@angular/core';
import { MessageService } from '../services/message.service';
import { MessageType } from '../models/message-type';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  public messageService: MessageService = inject(MessageService);
  constructor() {}

  public onDetailsClick(event: Event): void {
    event.preventDefault();
    this.messageService.addMessage('Программа тура скоро появится', MessageType.WARN);
  }
}
