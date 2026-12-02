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

  it('deve carregar catálogos no início e manter tabela oculta até pesquisar', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);
    fixture.detectChanges();

    expect(component.instituicoes().length).toBeGreaterThan(0);
    expect(component.historicos().length).toBeGreaterThan(0);
    expect(component.pas().length).toBeGreaterThan(0);
    expect(component.pesquisaRealizada()).toBeFalse();
    expect(fixture.nativeElement.querySelector('app-tabela-lotes')).toBeNull();
  }));

  it('deve exibir barra, tabela e paginação ao pesquisar sem parâmetros', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.aoPesquisar({});
    tick(300);
    fixture.detectChanges();

    expect(component.pesquisaRealizada()).toBeTrue();
    expect(component.lotes().length).toBe(5);
    expect(component.totalItems()).toBe(12);
    expect(component.totalPages()).toBe(3);
  }));

  it('deve abrir o lote selecionado e o modal ao acionar INCLUIR e adicionar lançamento em memória', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.aoPesquisar({});
    tick(300);

    component.alternarSelecao(2);
    component.executarAcaoBarra('incluir');
    tick(300);
    fixture.detectChanges();

    expect(component.loteAtivo()?.id).toBe(2);
    expect(component.modalAberto()).toBeTrue();

    component.buscarContaCorrente('44444');
    tick(250);
    expect(component.contaEncontrada()?.titular).toBe('Ana Paula Costa');

    component.salvarLancamento({
      manterDados: false,
      payload: {
        contaCorrente: '44444',
        nomeTitular: 'Ana Paula Costa',
        valor: 850,
        historico: 'Lançamento Manual',
        estorno: false,
        documento: 'DOC-99',
        pa: '0001 - PA Matriz',
      },
    });
    tick(600);
    fixture.detectChanges();

    expect(component.modalAberto()).toBeFalse();
    expect(component.loteAtivo()?.id).toBe(2);
    expect(component.loteAtivo()?.quantLancamentos).toBe(2);
    expect(component.loteAtivo()?.valor).toBe(1850);
  }));

  it('deve duplicar e excluir lançamento na grade do lote', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.aoPesquisar({});
    tick(300);

    component.alternarSelecao(2);
    component.executarAcaoBarra('alterar');
    tick(300);
    fixture.detectChanges();

    const original = component.loteAtivo()!.lancamentos[0];
    component.duplicarLancamento(original);
    tick(600);
    expect(component.loteAtivo()?.quantLancamentos).toBe(2);

    component.excluirLancamento(component.loteAtivo()!.lancamentos[1]);
    tick(600);
    expect(component.loteAtivo()?.quantLancamentos).toBe(1);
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
