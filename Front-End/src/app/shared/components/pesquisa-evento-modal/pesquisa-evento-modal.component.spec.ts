import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EVENTOS_CONTABEIS_MOCK } from '../../../core/mocks/dados-contabeis.mock';
import { PesquisaEventoModalComponent } from './pesquisa-evento-modal.component';

describe('PesquisaEventoModalComponent', () => {
  let fixture: ComponentFixture<PesquisaEventoModalComponent>;
  let component: PesquisaEventoModalComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PesquisaEventoModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PesquisaEventoModalComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('eventos', EVENTOS_CONTABEIS_MOCK.slice(0, 5));
    fixture.componentRef.setInput('totalPages', 2);
    fixture.detectChanges();
  });

  it('deve emitir listar ao submeter filtro de busca', () => {
    const spy = spyOn(component.listar, 'emit');
    component.form.patchValue({ campo: 'id', valor: '102' });
    component.aoListar(1);

    expect(spy).toHaveBeenCalledWith({
      campo: 'id',
      valor: '102',
      page: 1,
    });
  });

  it('deve selecionar evento e emitir selecionar ao clicar em OK', () => {
    const spy = spyOn(component.selecionar, 'emit');
    const evento = EVENTOS_CONTABEIS_MOCK[0];

    component.escolherLinha(evento);
    fixture.detectChanges();
    component.aoConfirmar();

    expect(spy).toHaveBeenCalledWith(evento);
  });
});

