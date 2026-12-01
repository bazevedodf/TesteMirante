import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ConsultaLotesPageComponent } from './consulta-lotes.page';

describe('ConsultaLotesPageComponent', () => {
  let fixture: ComponentFixture<ConsultaLotesPageComponent>;
  let component: ConsultaLotesPageComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultaLotesPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultaLotesPageComponent);
    component = fixture.componentInstance;
  });

  it('deve carregar instituições no início e manter tabela oculta até pesquisar', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);
    fixture.detectChanges();

    expect(component.instituicoes().length).toBeGreaterThan(0);
    expect(component.pesquisaRealizada()).toBeFalse();
    expect(fixture.nativeElement.querySelector('app-tabela-lotes')).toBeNull();
  }));

  it('deve exibir barra, tabela e paginação ao pesquisar sem parâmetros trazendo todos os lotes', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.aoPesquisar({});
    tick(300);
    fixture.detectChanges();

    expect(component.pesquisaRealizada()).toBeTrue();
    expect(component.lotes().length).toBe(5);
    expect(component.totalItems()).toBe(12);
    expect(component.totalPages()).toBe(3);
    expect(fixture.nativeElement.querySelector('app-tabela-lotes')).toBeTruthy();
  }));

  it('deve ocultar resultados novamente ao acionar Limpar', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.aoPesquisar({});
    tick(300);
    expect(component.pesquisaRealizada()).toBeTrue();

    component.aoLimpar();
    fixture.detectChanges();

    expect(component.pesquisaRealizada()).toBeFalse();
    expect(component.lotes().length).toBe(0);
  }));

  it('deve navegar para a página 2 e limpar seleção', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.aoPesquisar({});
    tick(300);

    component.alternarSelecao(2);
    expect(component.selecionadosIds()).toEqual([2]);

    component.aoMudarPagina(2);
    tick(300);
    fixture.detectChanges();

    expect(component.paginaAtual()).toBe(2);
    expect(component.selecionadosIds()).toEqual([]);
  }));

  it('deve confirmar lote selecionado e atualizar lista', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.aoPesquisar({});
    tick(300);

    component.alternarSelecao(2);
    component.executarAcaoBarra('confirmar');
    tick(600);
    fixture.detectChanges();

    expect(component.feedback()).toContain('confirmado(s)');
    expect(component.lotes().find((l) => l.id === 2)?.situacao).toBe('Confirmado');
  }));

  it('deve exibir erro amigável quando a consulta falhar', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.buscarLotes(true);
    tick(300);
    fixture.detectChanges();

    expect(component.erro()).toContain('Erro simulado');
    expect(component.carregando()).toBeFalse();
  }));
});
