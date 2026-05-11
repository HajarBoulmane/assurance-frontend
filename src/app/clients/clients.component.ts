import { Component, OnInit } from '@angular/core';
import { ClientService } from '../services/client.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  styleUrls: ['./clients.component.css']
})
export class ClientsComponent implements OnInit {
  clients: any[] = [];
  selectedClient: any = null;
  contrats: any[] = [];

  constructor(private clientService: ClientService,
              private authService: AuthService) {}

  ngOnInit() {
    this.clientService.getClients().subscribe(data => this.clients = data);
  }

  selectClient(client: any) {
    this.selectedClient = client;
    this.clientService.getContratsByClient(client.id)
      .subscribe(data => this.contrats = data);
  }

  deleteClient(id: number) {
    if (confirm('Supprimer ce client ?')) {
      this.clientService.deleteClient(id).subscribe(() => {
        this.clients = this.clients.filter(c => c.id !== id);
        if (this.selectedClient?.id === id) {
          this.selectedClient = null;
          this.contrats = [];
        }
      });
    }
  }

  deleteContrat(id: number) {
    if (confirm('Supprimer ce contrat ?')) {
      this.clientService.deleteContrat(id).subscribe(() => {
        this.contrats = this.contrats.filter(c => c.id !== id);
      });
    }
  }

  logout() {
    this.authService.logout();
  }
}