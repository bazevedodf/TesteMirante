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

  it('deve pesquisar eventos por ID, descrição e retornar paginado', async () => {
    const todos = await firstValueFrom(
      service.pesquisarEventos('id', '', { page: 1, pageSize: 5 })
    );
    expect(todos.items.length).toBe(5);
    expect(todos.totalItems).toBe(8);
    expect(todos.totalPages).toBe(2);

    const porId = await firstValueFrom(
      service.pesquisarEventos('id', '102', { page: 1, pageSize: 5 })
    );
    expect(porId.items.length).toBe(1);
    expect(porId.items[0].descricao).toBe('Centralizacao Titulo CSC Credito');

    const porDesc = await firstValueFrom(
      service.pesquisarEventos('descricao', 'estorno', { page: 1, pageSize: 5 })
    );
    expect(porDesc.items.length).toBe(1);
    expect(porDesc.items[0].id).toBe(104);
  });

  it('deve localizar evento por ID exato ou retornar erro', async () => {
    const ev = await firstValueFrom(service.obterEventoPorId(102));
    expect(ev.codigo).toBe('300');

    await expectAsync(
      firstValueFrom(service.obterEventoPorId(9999))
    ).toBeRejectedWithError('Evento #9999 não encontrado.');
  });
});
