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

  it('deve carregar instituições e lotes iniciais via serviços RxJS', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);
    fixture.detectChanges();

    expect(component.instituicoes().length).toBeGreaterThan(0);
    expect(component.totalItems()).toBe(12);
    expect(component.carregando()).toBeFalse();
  }));

  it('deve atualizar a pesquisa ao receber evento do componente de filtros', fakeAsync(() => {
    fixture.detectChanges();
    tick(300);

    component.aoPesquisar({ situacao: 'Confirmado' });
    tick(300);
    fixture.detectChanges();

    expect(component.lotes().every((l) => l.situacao === 'Confirmado')).toBeTrue();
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
