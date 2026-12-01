import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrlCurrencyMaskDirective } from './brl-currency-mask.directive';

@Component({
  imports: [ReactiveFormsModule, BrlCurrencyMaskDirective],
  template: `<input type="text" appBrlCurrencyMask [formControl]="ctrl" />`,
})
class TestHostComponent {
  ctrl = new FormControl<number | null>(null);
}

describe('BrlCurrencyMaskDirective', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;
  let input: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  it('deve formatar o valor digitado em pt-BR e manter number no FormControl', () => {
    input.value = '100000';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(input.value).toBe('1.000,00');
    expect(host.ctrl.value).toBe(1000);
  });

  it('deve exibir valor formatado quando o FormControl é atualizado programaticamente', () => {
    host.ctrl.setValue(2450.5);
    fixture.detectChanges();

    expect(input.value).toBe('2.450,50');
  });

  it('deve limpar para null quando o campo ficar vazio', () => {
    input.value = '';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(input.value).toBe('');
    expect(host.ctrl.value).toBeNull();
  });
});

