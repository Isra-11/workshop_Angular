import { Component } from '@angular/core';
import { inject } from '@angular/core';
import { ConfService } from '../../services/conf-service';
@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  service=inject(ConfService);
  length=this.service.size();
  links=[
     { name: 'Accueil' },
     { name: 'Profil' },
     { name: 'Conférences' },
     { name: 'Détail' },
     { name: 'Amis' },
     { name: 'Notifications' }
  ]
   
  
}
