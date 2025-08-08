import { Component, OnInit } from '@angular/core';
import { ReminderService } from '../../services/reminder.service';

export interface Reminder {
  _id?: string; // Backend may return Mongo-style IDs
  text: string;
}

@Component({
  selector: 'app-reminders',
  templateUrl: './reminders.component.html',
  styleUrls: ['./reminders.component.css']
})
export class RemindersComponent implements OnInit {
  reminders: Reminder[] = [];
  newReminder: string = '';

  constructor(private reminderService: ReminderService) {}

  ngOnInit(): void {
    this.loadReminders();
  }

  loadReminders(): void {
    this.reminderService.getReminders().subscribe({
      next: (data: Reminder[]) => {
        this.reminders = data;
      },
      error: (err) => console.error('Error loading reminders:', err)
    });
  }

  addReminder(): void {
    if (!this.newReminder.trim()) return;

    const reminder: Reminder = { text: this.newReminder.trim() };
    this.reminderService.addReminder(reminder).subscribe({
      next: () => {
        this.newReminder = '';
        this.loadReminders();
      },
      error: (err) => console.error('Error adding reminder:', err)
    });
  }

  deleteReminder(id?: string): void {
    if (!id) return;
    this.reminderService.deleteReminder(id).subscribe({
      next: () => {
        this.loadReminders();
      },
      error: (err) => console.error('Error deleting reminder:', err)
    });
  }
}
