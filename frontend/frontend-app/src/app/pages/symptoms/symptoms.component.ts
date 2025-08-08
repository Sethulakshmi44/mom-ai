import { Component, OnInit } from '@angular/core';
import { SymptomService } from '../../services/symptom.service';

export interface Symptom {
  _id?: string;
  name: string;
  date: string;
}

@Component({
  selector: 'app-symptoms',
  templateUrl: './symptoms.component.html',
  styleUrls: ['./symptoms.component.css']
})
export class SymptomsComponent implements OnInit {
  symptoms: Symptom[] = [];
  symptom: string = '';
  date: string = '';

  constructor(private symptomService: SymptomService) {}

  ngOnInit(): void {
    this.loadSymptoms();
  }

  loadSymptoms(): void {
    this.symptomService.getSymptoms().subscribe({
      next: (data: Symptom[]) => {
        this.symptoms = data;
      },
      error: (err) => console.error('Error loading symptoms:', err)
    });
  }

  addSymptom(): void {
    if (!this.symptom.trim() || !this.date) return;

    const newSymptom: Symptom = { name: this.symptom.trim(), date: this.date };
    this.symptomService.addSymptom(newSymptom).subscribe({
      next: () => {
        this.symptom = '';
        this.date = '';
        this.loadSymptoms();
      },
      error: (err) => console.error('Error adding symptom:', err)
    });
  }

  deleteSymptom(id?: string): void {
    if (!id) return;
    this.symptomService.deleteSymptom(id).subscribe({
      next: () => {
        this.loadSymptoms();
      },
      error: (err) => console.error('Error deleting symptom:', err)
    });
  }
}
