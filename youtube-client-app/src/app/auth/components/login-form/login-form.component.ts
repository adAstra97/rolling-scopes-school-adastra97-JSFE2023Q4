import { Component, OnInit, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { LoginService } from '../../../core/services/login/login.service';
import { CustomButtonComponent } from '../../../shared/components/custom-button/custom-button.component';

@Component({
  selector: 'app-login-form',
  standalone: false,
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.scss',
})
export class LoginFormComponent implements OnInit {
  @ViewChild(CustomButtonComponent) customButton!: CustomButtonComponent;

  public loginForm = new FormGroup({
    login: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required),
  });

  constructor(
    private router: Router,
    private loginService: LoginService
  ) {}

  public ngOnInit(): void {
    setTimeout(() => {
      this.customButton.buttonType = 'submit';
    }, 0);
  }

  public onLoginSubmit(): void {
    if (this.loginForm.valid) {
      this.loginService.login();
    }
  }
}
