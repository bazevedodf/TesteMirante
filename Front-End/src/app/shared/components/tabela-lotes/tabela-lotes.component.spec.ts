import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LOTES_MOCK } from '../../../core/mocks/dados-contabeis.mock';
import { TabelaLotesComponent } from './tabela-lotes.component';

describe('TabelaLotesComponent', () => {
  let fixture: ComponentFixture<TabelaLotesComponent>;
  let component: TabelaLotesComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabelaLotesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabelaLotesComponent);
    component = fixture.componentInstance;
  });

  it('deve renderizar as linhas formatadas em pt-BR', () => {
    fixture.componentRef.setInput('lotes', LOTES_MOCK.slice(0, 2));
    fixture.detectChanges();

    const texto = fixture.nativeElement.textContent;
    expect(texto).toContain('26/04/2026');
    expect(texto).toContain('1.000,00');
    expect(texto).toContain('gearqc0300_00');
  });

  it('deve emitir alternarSelecao ao clicar no checkbox da linha e alternarTodos no cabeçalho', () => {
    const spyItem = spyOn(component.alternarSelecao, 'emit');
    const spyTodos = spyOn(component.alternarTodos, 'emit');

    fixture.componentRef.setInput('lotes', LOTES_MOCK.slice(0, 2));
    fixture.detectChanges();

    const checkboxes = fixture.nativeElement.querySelectorAll(
      'input[type="checkbox"]'
    ) as NodeListOf<HTMLInputElement>;

    checkboxes[0].checked = true;
    checkboxes[0].dispatchEvent(new Event('change'));
    expect(spyTodos).toHaveBeenCalledWith(true);

    checkboxes[1].dispatchEvent(new Event('change'));
    expect(spyItem).toHaveBeenCalledWith(2);
  });

  it('deve exibir empty state quando a lista estiver vazia', () => {
    fixture.componentRef.setInput('lotes', []);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Nenhum lote encontrado'
    );
  });
});

