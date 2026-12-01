import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { DominioService } from './dominio.service';

describe('DominioService', () => {
  let service: DominioService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DominioService);
  });

  it('deve listar instituições, históricos e PAs', async () => {
    const instituicoes = await firstValueFrom(service.listarInstituicoes());
    const historicos = await firstValueFrom(service.listarHistoricos());
    const pas = await firstValueFrom(service.listarPas());

    expect(instituicoes.length).toBeGreaterThan(0);
    expect(historicos.some((h) => h.descricao === 'Lançamento Manual')).toBeTrue();
    expect(pas.length).toBeGreaterThan(0);
  });

  it('deve localizar a conta corrente ativa 44444 e retornar o titular', async () => {
    const conta = await firstValueFrom(service.buscarContaCorrente(' 44444 '));
    expect(conta.numero).toBe('44444');
    expect(conta.titular).toBe('Ana Paula Costa');
  });

  it('deve retornar erro para conta corrente inexistente', async () => {
    await expectAsync(
      firstValueFrom(service.buscarContaCorrente('00000'))
    ).toBeRejectedWithError('Conta corrente "00000" não encontrada.');
  });

  it('deve retornar erro para conta corrente encerrada (99999)', async () => {
    await expectAsync(
      firstValueFrom(service.buscarContaCorrente('99999'))
    ).toBeRejectedWithError('A conta corrente "99999" encontra-se encerrada.');
  });
});

