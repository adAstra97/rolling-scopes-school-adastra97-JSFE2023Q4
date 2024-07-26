import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { LoginService } from '../../../core/services/login/login.service';
import { CustomButtonComponent } from '../../../shared/components/custom-button/custom-button.component';
import { PasswordValidator } from '../../helpers/password.validator';

@Component({
  selector: 'app-login-form',
  standalone: false,
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.scss',
})
export class LoginFormComponent implements OnInit {
  @ViewChild(CustomButtonComponent) customButton!: CustomButtonComponent;

  loginForm!: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private loginService: LoginService
  ) {}

  public ngOnInit(): void {
    setTimeout(() => {
      this.customButton.buttonType = 'submit';
    }, 0);

    this.loginForm = this.formBuilder.group({
      login: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, PasswordValidator]],
    });
  }

  public onLoginSubmit(): void {
    if (this.loginForm.valid) {
      this.loginService.login();
    }
  }
}
