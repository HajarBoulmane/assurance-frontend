import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private apiUrl = 'http://localhost:8082/api';

  constructor(private http: HttpClient) {}

  getClients() {
    return this.http.get<any[]>(`${this.apiUrl}/clients`);
  }

  getContratsByClient(clientId: number) {
    return this.http.get<any[]>(`${this.apiUrl}/clients/${clientId}/contrats`);
  }

  deleteClient(id: number) {
    return this.http.delete(`${this.apiUrl}/clients/${id}`);
  }

  deleteContrat(id: number) {
    return this.http.delete(`${this.apiUrl}/contrats/${id}`);
  }
}