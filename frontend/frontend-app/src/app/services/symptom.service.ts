import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Symptom } from '../pages/symptoms/symptoms.component';

@Injectable({
  providedIn: 'root'
})
export class SymptomService {
  private apiUrl = 'http://localhost:5000/api/symptoms';

  constructor(private http: HttpClient) {}

  getSymptoms(): Observable<Symptom[]> {
    return this.http.get<Symptom[]>(this.apiUrl);
  }

  addSymptom(symptom: Symptom): Observable<Symptom> {
    return this.http.post<Symptom>(this.apiUrl, symptom);
  }

  deleteSymptom(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
