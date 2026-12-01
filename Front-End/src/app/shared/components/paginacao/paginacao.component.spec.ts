import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PaginacaoComponent } from './paginacao.component';

describe('PaginacaoComponent', () => {
  let fixture: ComponentFixture<PaginacaoComponent>;
  let component: PaginacaoComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginacaoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginacaoComponent);
    component = fixture.componentInstance;
  });

  it('deve renderizar os botões de página e destacar a página atual', () => {
    fixture.componentRef.setInput('paginaAtual', 2);
    fixture.componentRef.setInput('totalPages', 3);
    fixture.componentRef.setInput('totalItems', 12);
    fixture.detectChanges();

    const ativa = fixture.nativeElement.querySelector(
      '.paginacao__btn--ativa'
    ) as HTMLButtonElement;
    expect(ativa.textContent?.trim()).toBe('2');
  });

  it('deve emitir mudarPagina ao clicar na próxima página e primeira/última', () => {
    const spy = spyOn(component.mudarPagina, 'emit');
    fixture.componentRef.setInput('paginaAtual', 1);
    fixture.componentRef.setInput('totalPages', 3);
    fixture.detectChanges();

    component.irPara(3);
    expect(spy).toHaveBeenCalledWith(3);

    component.irPara(1);
    expect(spy).toHaveBeenCalledTimes(1);
  });
});

