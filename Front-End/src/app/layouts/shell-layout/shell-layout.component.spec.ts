import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ShellLayoutComponent } from './shell-layout.component';

describe('ShellLayoutComponent', () => {
  let fixture: ComponentFixture<ShellLayoutComponent>;
  let component: ShellLayoutComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShellLayoutComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ShellLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve exibir o título Outros Créditos/Débitos, breadcrumb e menu Contábil', () => {
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.shell__title')?.textContent?.trim()).toBe(
      'Outros Créditos/Débitos'
    );
    expect(el.querySelector('.shell__breadcrumb')?.textContent).toContain(
      'Início'
    );
    expect(el.querySelector('.shell__nav-label')?.textContent?.trim()).toBe(
      'Contábil'
    );
  });

  it('deve alternar e fechar o menu mobile via signal', () => {
    expect(component.menuMobileAberto()).toBeFalse();
    component.alternarMenuMobile();
    expect(component.menuMobileAberto()).toBeTrue();
    component.fecharMenuMobile();
    expect(component.menuMobileAberto()).toBeFalse();
  });
});

