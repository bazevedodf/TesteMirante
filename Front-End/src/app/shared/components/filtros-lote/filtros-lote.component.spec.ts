import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FiltrosLoteComponent } from './filtros-lote.component';

describe('FiltrosLoteComponent', () => {
  let fixture: ComponentFixture<FiltrosLoteComponent>;
  let component: FiltrosLoteComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltrosLoteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FiltrosLoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve iniciar expandido e alternar expansão ao clicar no botão recolher', () => {
    expect(component.expandido()).toBeTrue();
    component.alternarExpansao();
    expect(component.expandido()).toBeFalse();
  });

  it('deve emitir os filtros preenchidos ao pesquisar', () => {
    const spy = spyOn(component.pesquisar, 'emit');

    component.form.patchValue({
      situacao: 'Aberto',
      idLoteDe: 1,
      idLoteAte: 10,
    });
    component.aoPesquisar();

    expect(spy).toHaveBeenCalledWith(
      jasmine.objectContaining({
        situacao: 'Aberto',
        idLoteDe: 1,
        idLoteAte: 10,
      })
    );
  });

  it('não deve emitir pesquisa quando faixa De > Até estiver inválida', () => {
    const spy = spyOn(component.pesquisar, 'emit');

    component.form.patchValue({
      idLoteDe: 20,
      idLoteAte: 10,
    });
    fixture.detectChanges();
    component.aoPesquisar();

    expect(component.form.invalid).toBeTrue();
    expect(component.temErroFaixa('idLoteDe')).toBeTrue();
    expect(spy).not.toHaveBeenCalled();
  });

  it('deve resetar o formulário e emitir limpar ao acionar Limpar', () => {
    const spy = spyOn(component.limpar, 'emit');
    component.form.patchValue({ situacao: 'Confirmado', idLoteDe: 5 });

    component.aoLimpar();

    expect(component.form.value.situacao).toBe('TODAS');
    expect(component.form.value.idLoteDe).toBeNull();
    expect(spy).toHaveBeenCalled();
  });
});

