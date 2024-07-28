import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

import { LoginService } from '../../../core/services/login/login.service';
import { PasswordValidator } from '../../helpers/password.validator';

interface ILoginForm {
  login: FormControl<string | null>;
  password: FormControl<string | null>;
}

@Component({
  selector: 'app-login-form',
  standalone: false,
  templateUrl: './login-form.component.html',
  styleUrl: './login-form.component.scss',
})
export class LoginFormComponent implements OnInit {
  public loginForm!: FormGroup<ILoginForm>;

  constructor(
    private formBuilder: FormBuilder,
    private loginService: LoginService
  ) {}

  public ngOnInit(): void {
    this.loginForm = this.formBuilder.group<ILoginForm>({
      login: this.formBuilder.control('', [
        Validators.required,
        Validators.email,
      ]),
      password: this.formBuilder.control('', [
        Validators.required,
        PasswordValidator,
      ]),
    });
  }

  public onLoginSubmit(): void {
    if (this.loginForm.valid) {
      this.loginService.login();
    }
  }
}
