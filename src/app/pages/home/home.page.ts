import { Component, OnInit } from '@angular/core';
import { IonicModule, NavController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class HomePage implements OnInit {
  username: string = 'Usuario'; // valor por defecto

  constructor(private navCtrl: NavController) {}

  ngOnInit() {
    const email = localStorage.getItem('email');

    if (email) {
      // Extrae el nombre antes del "@"
      const namePart = email.split('@')[0];
      this.username = namePart.charAt(0).toUpperCase() + namePart.slice(1);
    }
    // 👇 Ya no redirige automáticamente
  }

  logout() {
    // Eliminar los datos del usuario
    localStorage.removeItem('email');

    // Redirigir manualmente al login solo cuando se presione el botón
    this.navCtrl.navigateRoot('/login');
  }
}
