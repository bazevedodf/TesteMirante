import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsultaLotesPageComponent } from './consulta-lotes.page';

describe('ConsultaLotesPageComponent', () => {
  let fixture: ComponentFixture<ConsultaLotesPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultaLotesPageComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsultaLotesPageComponent);
    fixture.detectChanges();
  });

  it('deve renderizar a área de consulta de lotes', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.consulta-lotes')).toBeTruthy();
  });
});

