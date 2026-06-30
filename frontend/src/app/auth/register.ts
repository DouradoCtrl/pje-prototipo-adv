import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-radial from-slate-900 via-zinc-950 to-black px-4 relative overflow-hidden">
      <!-- Background Decorative Lights -->
      <div class="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>

      <div class="w-full max-w-md bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl shadow-2xl transition duration-500 hover:border-white/15">
        <div class="text-center mb-8">
          <h2 class="text-3xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
            Crie sua Conta
          </h2>
          <p class="text-zinc-400 mt-2 text-sm">Registre-se para obter acesso total ao sistema</p>
        </div>

        @if (errorMessage()) {
          <div class="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
            <span>{{ errorMessage() }}</span>
          </div>
        }

        @if (successMessage()) {
          <div class="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <span>{{ successMessage() }}</span>
          </div>
        }

        <form (submit)="onSubmit()" class="space-y-6">
          <div>
            <label class="block text-zinc-300 text-sm font-medium mb-2">Endereço de E-mail</label>
            <input
              type="email"
              name="email"
              [(ngModel)]="email"
              required
              email
              placeholder="seu-email@exemplo.com"
              class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition duration-300"
            />
          </div>

          <div>
            <label class="block text-zinc-300 text-sm font-medium mb-2">Sua Senha</label>
            <input
              type="password"
              name="password"
              [(ngModel)]="password"
              required
              placeholder="Mínimo de 6 caracteres"
              class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition duration-300"
            />
          </div>

          <div>
            <label class="block text-zinc-300 text-sm font-medium mb-2">Confirme a Senha</label>
            <input
              type="password"
              name="confirmPassword"
              [(ngModel)]="confirmPassword"
              required
              placeholder="Repita sua senha"
              class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition duration-300"
            />
          </div>

          <button
            type="submit"
            [disabled]="isLoading() || successMessage().length > 0"
            class="w-full py-3.5 px-4 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-indigo-500/20 active:scale-[0.98] transition duration-300 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            @if (isLoading()) {
              <svg class="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Criando Conta...</span>
            } @else {
              <span>Registrar</span>
            }
          </button>
        </form>

        <div class="mt-8 text-center border-t border-white/5 pt-6">
          <p class="text-zinc-400 text-sm">
            Já possui uma conta?
            <a routerLink="/login" class="text-indigo-400 hover:text-indigo-300 font-semibold underline decoration-indigo-400/30 underline-offset-4 hover:decoration-indigo-300 transition duration-200">
              Faça login
            </a>
          </p>
        </div>
      </div>
    </div>
  `
})
export class Register {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  confirmPassword = '';
  
  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  onSubmit(): void {
    if (!this.email || !this.password || !this.confirmPassword) {
      this.errorMessage.set('Por favor, preencha todos os campos.');
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage.set('A senha precisa ter no mínimo 6 caracteres.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage.set('As senhas digitadas não coincidem.');
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    this.authService.register(this.email, this.password).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.successMessage.set('Registro realizado com sucesso! Redirecionando...');
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },
      error: (err) => {
        this.isLoading.set(false);
        const errText = err.error?.error || 'Ocorreu um erro ao tentar realizar o cadastro.';
        this.errorMessage.set(errText);
      }
    });
  }
}
