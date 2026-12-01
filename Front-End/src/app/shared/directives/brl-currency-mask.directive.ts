import {
  Directive,
  ElementRef,
  HostListener,
  forwardRef,
  inject,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

/**
 * Diretiva de máscara monetária pt-BR (ex.: 1.000,00) que mantém `number | null`
 * no FormControl subjacente.
 */
@Directive({
  selector: 'input[appBrlCurrencyMask]',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => BrlCurrencyMaskDirective),
      multi: true,
    },
  ],
})
export class BrlCurrencyMaskDirective implements ControlValueAccessor {
  private readonly el = inject(ElementRef<HTMLInputElement>);
  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: number | null | undefined): void {
    if (value === null || value === undefined || Number.isNaN(value)) {
      this.el.nativeElement.value = '';
      return;
    }
    this.el.nativeElement.value = this.formatarNumeroPtBr(value);
  }

  registerOnChange(fn: (value: number | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.el.nativeElement.disabled = isDisabled;
  }

  @HostListener('input', ['$event'])
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const digitos = input.value.replace(/\D/g, '');

    if (!digitos) {
      input.value = '';
      this.onChange(null);
      return;
    }

    const numero = Number(digitos) / 100;
    input.value = this.formatarNumeroPtBr(numero);
    this.onChange(numero);
  }

  @HostListener('blur')
  onBlur(): void {
    this.onTouched();
  }

  private formatarNumeroPtBr(valor: number): string {
    return valor.toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }
}

