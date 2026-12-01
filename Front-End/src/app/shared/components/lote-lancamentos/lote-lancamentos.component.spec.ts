import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LOTES_MOCK } from '../../../core/mocks/dados-contabeis.mock';
import { LoteLancamentosComponent } from './lote-lancamentos.component';

describe('LoteLancamentosComponent', () => {
  let fixture: ComponentFixture<LoteLancamentosComponent>;
  let component: LoteLancamentosComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoteLancamentosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LoteLancamentosComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('lote', LOTES_MOCK[0]);
    fixture.detectChanges();
  });

  it('deve exibir os dados do lote e seus lançamentos', () => {
    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('Lote #2');
    expect(texto).toContain('Ana Paula Costa');
    expect(texto).toContain('1.000,00');
  });

  it('deve emitir duplicar quando um lançamento estiver selecionado', () => {
    const spy = spyOn(component.duplicar, 'emit');
    component.selecionar(101);
    component.aoDuplicar();

    expect(spy).toHaveBeenCalledWith(LOTES_MOCK[0].lancamentos[0]);
  });

  it('deve emitir incluir ao clicar no botão INCLUIR', () => {
    const spy = spyOn(component.incluir, 'emit');
    const btn = Array.from(
      fixture.nativeElement.querySelectorAll('button')
    ).find((b) =>
      (b as HTMLButtonElement).textContent?.trim() === 'INCLUIR'
    ) as HTMLButtonElement;

    btn.click();
    expect(spy).toHaveBeenCalled();
  });
});

