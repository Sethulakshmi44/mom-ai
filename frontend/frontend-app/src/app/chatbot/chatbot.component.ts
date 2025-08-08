import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-chatbot',
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.css']
})
export class ChatbotComponent {
  userInput: string = '';
  messages: any[] = [];

  constructor(private http: HttpClient) {}

  sendMessage() {
    if (!this.userInput.trim()) return;

    // Push user message
    this.messages.push({ sender: 'user', text: this.userInput });

    const message = this.userInput;
    this.userInput = '';

    // Send to Rasa
    this.http.post('http://localhost:5005/webhooks/rest/webhook', {
      sender: 'user',  // You can change it to userId if you have one
      message: message
    }).subscribe((res: any) => {
      res.forEach((r: any) => {
        this.messages.push({ sender: 'bot', text: r.text });
      });
    }, (err) => {
      console.error('Rasa error', err);
    });
  }
}
