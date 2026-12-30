import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  reset() {
    this.num1 = null;
    this.num2 = null;
    this.result = null;
    this.errorMessage = '';
  }

  num1: any;
  num2: any;
  errorMessage: any;
  result: any;

  calculate(operation: string) {
    this.errorMessage = '';
    this.result = null;

    if (this.num1 === null || this.num2 === null ||
      this.num1 === undefined || this.num2 === undefined) {
      this.errorMessage = 'Both fields are required!';
      return;
    }

    switch (operation) {
      case 'add':
        this.result = this.num1 + this.num2;
        break;

      case 'subtract':
        this.result = this.num1 - this.num2;
        break;

      case 'multiply':
        this.result = this.num1 * this.num2;
        break;
        
      case 'divide':
        if (this.num2 === 0) {
          this.errorMessage = 'Cannot divide by zero!';
          return;
        }
        this.result = this.num1 / this.num2;
        break;
      
    }


  }

  protected readonly title = signal('calculator-app');
}
