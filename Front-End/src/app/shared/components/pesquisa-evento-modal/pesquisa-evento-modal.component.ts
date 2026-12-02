import {
  Component,
  HostListener,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CampoBuscaEvento, EventoContabil } from '../../../core/models';
import { DataBrPipe } from '../../pipes/data-br.pipe';

export interface FiltroPesquisaEvento {
  campo: CampoBuscaEvento;
  valor: string;
  page: number;
}

@Component({
  selector: 'app-pesquisa-evento-modal',
  imports: [ReactiveFormsModule, DataBrPipe],
  templateUrl: './pesquisa-evento-modal.component.html',
  styleUrl: './pesquisa-evento-modal.component.scss',
})
export class PesquisaEventoModalComponent {
  private readonly fb = inject(FormBuilder);

  readonly eventos = input<EventoContabil[]>([]);
  readonly paginaAtual = input(1);
  readonly totalPages = input(1);
  readonly carregando = input(false);

  readonly listar = output<FiltroPesquisaEvento>();
  readonly selecionar = output<EventoContabil>();
  readonly fechar = output<void>();

  readonly eventoSelecionado = signal<EventoContabil | null>(null);

  readonly form = this.fb.group({
    campo: ['id' as CampoBuscaEvento],
    valor: [''],
  });

  @HostListener('document:keydown.escape', ['$event'])
  aoPressionarEsc(event: KeyboardEvent): void {
    event.stopPropagation();
    this.fechar.emit();
  }

  aoListar(page = 1): void {
    const v = this.form.getRawValue();
    this.eventoSelecionado.set(null);
    this.listar.emit({
      campo: v.campo ?? 'id',
      valor: v.valor ?? '',
      page,
    });
  }

  escolherLinha(evento: EventoContabil): void {
    this.eventoSelecionado.set(evento);
  }

  aoConfirmar(): void {
    const selecionado = this.eventoSelecionado();
    if (selecionado) {
      this.selecionar.emit(selecionado);
    }
  }
}

