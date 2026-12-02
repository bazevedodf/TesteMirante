import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HISTORICOS_MOCK, PAS_MOCK } from '../../../core/mocks/dados-contabeis.mock';
import { LancamentoModalComponent } from './lancamento-modal.component';

describe('LancamentoModalComponent', () => {
  let fixture: ComponentFixture<LancamentoModalComponent>;
  let component: LancamentoModalComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LancamentoModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LancamentoModalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('historicos', HISTORICOS_MOCK);
    fixture.componentRef.setInput('pas', PAS_MOCK);
    fixture.detectChanges();
  });

  it('deve iniciar com Situação Pendente e botão Confirmar desabilitado se inválido', () => {
    const situacao = fixture.nativeElement.querySelector(
      '#situacaoLancamento'
    ) as HTMLInputElement;
    expect(situacao.value).toBe('Pendente');
    expect(component.podeConfirmar()).toBeFalse();
  });

  it('deve emitir buscarConta ao clicar na lupa com conta preenchida', () => {
    const spy = spyOn(component.buscarConta, 'emit');
    component.form.controls.contaCorrente.setValue('44444');
    component.aoBuscarConta();

    expect(spy).toHaveBeenCalledWith('44444');
  });

  it('deve permitir confirmar quando formulário e conta estiverem válidos', () => {
    const spy = spyOn(component.confirmar, 'emit');
    fixture.componentRef.setInput('contaEncontrada', {
      numero: '44444',
      titular: 'Ana Paula Costa',
      agencia: '0001',
      ativa: true,
    });

    component.form.patchValue({
      contaCorrente: '44444',
      valor: 1000,
      historico: 'Lançamento Manual',
      estorno: false,
      documento: 'DOC-001',
      pa: '0001 - PA Matriz',
      complHistorico: 'Complemento teste',
    });
    fixture.detectChanges();

    expect(component.podeConfirmar()).toBeTrue();
    component.aoConfirmar();
    expect(spy).toHaveBeenCalledWith(
      jasmine.objectContaining({
        manterDados: false,
        payload: jasmine.objectContaining({
          contaCorrente: '44444',
          nomeTitular: 'Ana Paula Costa',
          valor: 1000,
        }),
      })
    );
  });

  it('deve emitir manterDados true quando checkbox estiver marcado', () => {
    const spy = spyOn(component.confirmar, 'emit');
    fixture.componentRef.setInput('contaEncontrada', {
      numero: '44444',
      titular: 'Ana Paula Costa',
      agencia: '0001',
      ativa: true,
    });
    component.manterDados.set(true);
    component.form.patchValue({
      contaCorrente: '44444',
      valor: 500,
      historico: 'Lançamento Manual',
      documento: 'DOC-002',
      pa: '0001 - PA Matriz',
      complHistorico: 'Compl teste',
    });
    fixture.detectChanges();

    component.aoConfirmar();
    expect(spy).toHaveBeenCalledWith(
      jasmine.objectContaining({
        manterDados: true,
      })
    );
  });

  it('deve emitir fechar ao pressionar Escape', () => {
    const spy = spyOn(component.fechar, 'emit');
    component.aoPressionarEsc();
    expect(spy).toHaveBeenCalled();
  });
});

