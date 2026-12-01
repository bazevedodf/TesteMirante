import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BarraAcoesLoteComponent } from './barra-acoes-lote.component';

describe('BarraAcoesLoteComponent', () => {
  let fixture: ComponentFixture<BarraAcoesLoteComponent>;
  let component: BarraAcoesLoteComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BarraAcoesLoteComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BarraAcoesLoteComponent);
    component = fixture.componentInstance;
  });

  it('deve desabilitar todos os botões quando nenhum lote estiver selecionado', () => {
    fixture.componentRef.setInput('quantidadeSelecionados', 0);
    fixture.detectChanges();

    const botoes = Array.from(
      fixture.nativeElement.querySelectorAll('button')
    ) as HTMLButtonElement[];

    const porTexto = (texto: string) =>
      botoes.find((b) => b.textContent?.includes(texto));

    expect(porTexto('INCLUIR')?.disabled).toBeTrue();
    expect(porTexto('CONFIRMAR')?.disabled).toBeTrue();
    expect(porTexto('ENVIAR')?.disabled).toBeTrue();
    expect(porTexto('ALTERAR')?.disabled).toBeTrue();
    expect(porTexto('EXCLUIR')?.disabled).toBeTrue();
    expect(porTexto('VISUALIZAR JUSTIFICATIVA')?.disabled).toBeTrue();
    expect(porTexto('VISUALIZAR')?.disabled).toBeTrue();
  });

  it('deve habilitar ALTERAR, EXCLUIR e VISUALIZAR somente quando exatamente 1 lote estiver selecionado', () => {
    fixture.componentRef.setInput('quantidadeSelecionados', 1);
    fixture.detectChanges();

    expect(component.exatamenteUmSelecionado()).toBeTrue();

    fixture.componentRef.setInput('quantidadeSelecionados', 2);
    fixture.detectChanges();

    expect(component.algumSelecionado()).toBeTrue();
    expect(component.exatamenteUmSelecionado()).toBeFalse();
  });

  it('deve emitir a ação correspondente ao clicar em INCLUIR com 1 lote selecionado', () => {
    const spy = spyOn(component.acao, 'emit');
    fixture.componentRef.setInput('quantidadeSelecionados', 1);
    fixture.detectChanges();

    const btnIncluir = Array.from(
      fixture.nativeElement.querySelectorAll('button')
    ).find((b) =>
      (b as HTMLButtonElement).textContent?.includes('INCLUIR')
    ) as HTMLButtonElement;

    btnIncluir.click();
    expect(spy).toHaveBeenCalledWith('incluir');
  });
});

