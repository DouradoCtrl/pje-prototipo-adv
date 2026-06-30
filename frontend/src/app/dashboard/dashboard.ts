import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div class="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col font-sans">
      <!-- Navbar -->
      <nav class="border-b border-white/10 bg-white/5 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 bg-gradient-to-tr from-violet-500 to-indigo-500 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/20">
            P
          </div>
          <span class="text-xl font-bold bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            PJe Protótipo
          </span>
        </div>

        <div class="flex items-center gap-4">
          <div class="hidden sm:flex flex-col text-right">
            <span class="text-sm font-medium text-white">{{ currentUserEmail() }}</span>
            <span class="text-xs text-zinc-400">Usuário Logado</span>
          </div>

          <button
            (click)="onLogout()"
            class="px-4 py-2 border border-white/10 hover:border-rose-500/30 hover:bg-rose-500/10 text-zinc-300 hover:text-rose-300 font-medium rounded-xl text-sm transition duration-300 active:scale-[0.98]"
          >
            Sair
          </button>
        </div>
      </nav>

      <!-- Main Dashboard Grid -->
      <main class="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto space-y-8">
        <!-- Welcoming Hero -->
        <header class="bg-gradient-to-r from-violet-900/40 via-indigo-900/30 to-zinc-900 p-8 rounded-2xl border border-white/10 shadow-xl relative overflow-hidden">
          <div class="absolute -top-24 -right-24 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl"></div>
          <div class="relative z-10 space-y-4">
            <span class="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-300 text-xs font-semibold uppercase tracking-wider">
              Área Protegida
            </span>
            <h1 class="text-3xl md:text-4xl font-extrabold text-white">
              Bem-vindo ao Painel PJe
            </h1>
            <p class="text-zinc-300 max-w-xl">
              Você está autenticado e conectado com sucesso usando a sessão segura baseada em JWT e SQLite.
            </p>
          </div>
        </header>

        <!-- Stats Cards -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/15 transition duration-300 shadow-lg">
            <span class="text-sm text-zinc-400 block font-medium mb-1">Status da Sessão</span>
            <div class="flex items-center gap-2 mt-2">
              <span class="h-2.5 w-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
              <span class="text-2xl font-bold text-white">Ativa</span>
            </div>
            <p class="text-xs text-zinc-500 mt-2">Token JWT válido armazenado</p>
          </div>

          <div class="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/15 transition duration-300 shadow-lg">
            <span class="text-sm text-zinc-400 block font-medium mb-1">Banco de Dados</span>
            <span class="text-2xl font-bold text-white block mt-1">SQLite3</span>
            <p class="text-xs text-zinc-500 mt-2">Integração backend ativa</p>
          </div>

          <div class="bg-white/5 border border-white/10 p-6 rounded-2xl hover:border-white/15 transition duration-300 shadow-lg">
            <span class="text-sm text-zinc-400 block font-medium mb-1">Identificação</span>
            <span class="text-lg font-semibold text-zinc-200 block truncate mt-1">
              {{ currentUserEmail() }}
            </span>
            <p class="text-xs text-zinc-500 mt-3">ID do Registro: #{{ currentUserId() }}</p>
          </div>
        </section>
      </main>
    </div>
  `
})
export class Dashboard {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  currentUserEmail(): string {
    const user = this.authService.currentUser();
    return user ? user.email : 'usuario@exemplo.com';
  }

  currentUserId(): number {
    const user = this.authService.currentUser();
    return user ? user.id : 0;
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
