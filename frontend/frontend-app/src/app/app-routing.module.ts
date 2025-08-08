// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthComponent } from './pages/auth/auth.component';
import { ChatbotComponent } from './chatbot/chatbot.component';
import { HomeComponent } from './pages/home/home.component'; // <-- new import
import { RemindersComponent } from './pages/reminders/reminders.component'; // <-- to create
import { SymptomsComponent } from './pages/symptoms/symptoms.component'; // <-- to create

const routes: Routes = [
  { path: '', component: AuthComponent },
  { path: 'home', component: HomeComponent },
  { path: 'chatbot', component: ChatbotComponent },
  { path: 'reminders', component: RemindersComponent },
  { path: 'symptoms', component: SymptomsComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
