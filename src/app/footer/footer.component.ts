import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MessageService } from '../services/message.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  public email: string = '';
  private messageService: MessageService = inject(MessageService);

  public onSubscribe(): void {
    const trimmedEmail = this.email.trim();

    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      this.messageService.showError('Введите корректный e-mail адрес');
      return;
    }

    this.messageService.showSuccess(`Вы подписались на рассылку: ${trimmedEmail}`);
    this.email = '';
  }
}
