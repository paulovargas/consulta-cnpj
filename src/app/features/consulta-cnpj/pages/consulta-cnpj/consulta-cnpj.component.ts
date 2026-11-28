import { Component, inject, signal } from '@angular/core';
import { ConsultaCnpjService } from '../../../../core/services/consulta-cnpj.service';
import { Empresa } from '../../models/empresa.model';

@Component({
  selector: 'app-consulta-cnpj',
  templateUrl: './consulta-cnpj.component.html',
  styleUrl: './consulta-cnpj.component.css',
})
export class ConsultaCnpjComponent {
  private readonly consultaService = inject(ConsultaCnpjService);
  protected readonly cnpj = signal('');
  protected readonly digits = signal('');
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly result = signal<Empresa | null>(null);

  protected onInput(event: Event): void {
    const raw = (event.target as HTMLInputElement).value.replace(/\D/g, '').slice(0, 14);
    this.digits.set(raw);
    this.cnpj.set(raw.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2'));
    this.error.set('');
  }

  protected consultar(event: Event): void {
    event.preventDefault();
    if (this.digits().length !== 14 || this.loading()) return;

    this.loading.set(true);
    this.error.set('');
    this.result.set(null);
    this.consultaService.consultar(this.digits()).subscribe({
      next: (empresa) => { this.result.set(empresa); this.loading.set(false); },
      error: (error: Error) => {
        this.error.set(error.message || 'Não foi possível consultar este CNPJ agora. Verifique o número e tente novamente.');
        this.loading.set(false);
      },
    });
  }

  protected formatCnpj(value: string): string {
    const digits = value.replace(/\D/g, '');
    return digits.length === 14 ? digits.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, '$1.$2.$3/$4-$5') : value;
  }

  protected endereco(empresa: Empresa): string {
    const estabelecimento = empresa.estabelecimento;
    if (!estabelecimento) return '—';

    return [
      estabelecimento.tipo_logradouro,
      estabelecimento.logradouro,
      estabelecimento.numero,
      estabelecimento.complemento,
      estabelecimento.bairro,
      estabelecimento.cep,
    ].filter(Boolean).join(', ') || '—';
  }
}
