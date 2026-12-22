import { Injectable } from '@angular/core';
import { IMessage } from '../models/message';
import { MessageType } from '../models/message-type';

@Injectable({
  providedIn: 'root',
})
export class MessageService {
  private messages: IMessage[] = [];
  private nextId: number = 1;

  public getMessages(): IMessage[] {
    return this.messages;
  }

  public showSuccess(text: string): void {
    this.addMessage(text, MessageType.SUCCESS);
  }

  public showError(text: string): void {
    this.addMessage(text, MessageType.ERROR);
  }

  public showWarn(text: string): void {
    this.addMessage(text, MessageType.WARN);
  }

  public showInfo(text: string): void {
    this.addMessage(text, MessageType.INFO);
  }

  public closeMessage(id: number): void {
    this.messages = this.messages.filter((msg) => msg.id !== id);
  }

  private addMessage(text: string, type: MessageType): void {
    const newMessage: IMessage = {
      id: this.nextId++,
      text: text,
      type: type,
    };

    this.messages.unshift(newMessage);

    setTimeout(() => {
      this.closeMessage(newMessage.id);
    }, 5000);
  }
}
