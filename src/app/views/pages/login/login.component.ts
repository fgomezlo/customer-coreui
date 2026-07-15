import { Component, inject, ViewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { IconDirective } from '@coreui/icons-angular';
import {
  ButtonCloseDirective,
  ButtonDirective,
  CardBodyComponent,
  CardComponent,
  ColComponent,
  ContainerComponent,
  FormControlDirective,
  FormDirective,
  InputGroupComponent,
  InputGroupTextDirective,
  ModalBodyComponent,
  ModalComponent,
  ModalFooterComponent,
  ModalHeaderComponent,
  ModalTitleDirective,
  RowComponent,
  SpinnerComponent,
  ToastBodyComponent,
  ToastComponent,
  ToastHeaderComponent,
  ToasterComponent
} from '@coreui/angular';
import { environment } from '../../../../environments/environment';
import { NgxCaptchaModule, ReCaptcha2Component } from 'ngx-captcha';
import { CustomerService } from '../../../services/customer.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [
    NgxCaptchaModule,
    ReactiveFormsModule,
    ContainerComponent,
    RowComponent,
    ColComponent,
    CardComponent,
    CardBodyComponent,
    FormDirective,
    InputGroupComponent,
    InputGroupTextDirective,
    IconDirective,
    FormControlDirective,
    ButtonDirective,
    ButtonCloseDirective,
    SpinnerComponent,
    ToastComponent,
    ToastHeaderComponent,
    ToastBodyComponent,
    ToasterComponent,
    ModalComponent,
    ModalHeaderComponent,
    ModalTitleDirective,
    ModalBodyComponent,
    ModalFooterComponent
  ]
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly customerService = inject(CustomerService);
  private readonly router = inject(Router);

  protected readonly siteKey: string = environment['recaptcha-site-key'];

  readonly loginForm = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
    recaptcha: ['', Validators.required]
  });

  readonly forgotPasswordForm = this.fb.nonNullable.group({
    customerCode: ['', Validators.required],
    forgotRecaptcha: ['', Validators.required]
  });

  readonly loading = this.customerService.loading;
  readonly toastMessage = this.customerService.toastMessage;
  readonly toastColor = this.customerService.toastColor;
  forgotPasswordVisible = false;

  @ViewChild('captchaElem') captchaElem!: ReCaptcha2Component;
  @ViewChild('forgotCaptchaElem') forgotCaptchaElem!: ReCaptcha2Component;
  currentYear: number = new Date().getFullYear();

  openForgotPasswordModal(): void {
    this.forgotPasswordVisible = true;
  }

  closeForgotPasswordModal(): void {
    this.forgotPasswordVisible = false;
    this.forgotCaptchaElem.resetCaptcha();
    this.forgotPasswordForm.reset();
  }

  submit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password, recaptcha } = this.loginForm.getRawValue();

    this.customerService.signIn({ username, password, recaptcha }).subscribe({
      next: () => {
        this.router.navigate(['/dashboard']);
      },
      error: () => {
        // keep the user on the login page while the toast shows the failure message
         this.captchaElem.resetCaptcha();
         this.loginForm.reset();
      }
    });
  }

  submitForgotPassword(): void {
    if (this.forgotPasswordForm.invalid) {
      console.log('Forgot password form is invalid', this.forgotPasswordForm);
      this.forgotPasswordForm.markAllAsTouched();
      return;
    }

    const { customerCode, forgotRecaptcha } = this.forgotPasswordForm.getRawValue();
    console.log('Recover password request', { customerCode, forgotRecaptcha });
    this.closeForgotPasswordModal();
  }
}
