import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, NavController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class LoginPage {
  email: string = '';
  password: string = '';

  constructor(private navCtrl: NavController) {}

  login() {
    if (!this.email || !this.password) {
      alert('Por favor completa todos los campos');
      return;
    }

    // Obtener usuarios guardados en localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Buscar el usuario que coincida con email y password
    const user = users.find(
      (u: any) => u.email === this.email && u.password === this.password
    );

    if (user) {
      alert('Inicio de sesión exitoso ✅');
      // Guardar sesión activa
      localStorage.setItem('activeUser', JSON.stringify(user));
      this.navCtrl.navigateForward('/home');
    } else {
      alert('Correo o contraseña incorrectos ❌');
    }
  }
}
