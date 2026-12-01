import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { LoteService } from './lote.service';

describe('LoteService', () => {
  let service: LoteService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoteService);
  });

  it('deve pesquisar lotes com paginação correta', async () => {
    const pagina1 = await firstValueFrom(
      service.pesquisarLotes({}, { page: 1, pageSize: 5 })
    );

    expect(pagina1.items.length).toBe(5);
    expect(pagina1.totalItems).toBe(12);
    expect(pagina1.totalPages).toBe(3);
    expect(pagina1.page).toBe(1);
  });

  it('deve filtrar por situação e faixa de valor', async () => {
    const resultado = await firstValueFrom(
      service.pesquisarLotes(
        { situacao: 'Aberto', valorDe: 900, valorAte: 1500 },
        { page: 1, pageSize: 10 }
      )
    );

    expect(resultado.items.length).toBeGreaterThan(0);
    for (const lote of resultado.items) {
      expect(lote.situacao).toBe('Aberto');
      expect(lote.valor).toBeGreaterThanOrEqual(900);
      expect(lote.valor).toBeLessThanOrEqual(1500);
    }
  });

  it('deve simular erro na pesquisa quando simularErro for true', async () => {
    await expectAsync(
      firstValueFrom(
        service.pesquisarLotes({}, { page: 1, pageSize: 5 }, true)
      )
    ).toBeRejectedWithError(
      'Erro simulado ao consultar lotes contábeis. Tente novamente.'
    );
  });

  it('deve enviar, confirmar e excluir lotes selecionados', async () => {
    const enviados = await firstValueFrom(service.enviarLotes([2]));
    expect(enviados[0].situacao).toBe('Enviado');

    const confirmados = await firstValueFrom(service.confirmarLotes([2]));
    expect(confirmados[0].situacao).toBe('Confirmado');
    expect(confirmados[0].usuarioAprovacao).toBe('supcontabil_01');

    await firstValueFrom(service.excluirLotes([2]));
    await expectAsync(
      firstValueFrom(service.obterLotePorId(2))
    ).toBeRejectedWithError('Lote #2 não encontrado.');
  });

  it('deve adicionar, atualizar, duplicar e excluir lançamentos recalculando o lote', async () => {
    const criado = await firstValueFrom(
      service.adicionarLancamento(2, {
        contaCorrente: '10203',
        nomeTitular: 'Carlos Eduardo Silva',
        valor: 500,
        historico: 'Lançamento Manual',
        estorno: false,
        documento: 'DOC-TESTE',
        descricao: 'Teste unitário',
        pa: '0001 - PA Matriz',
      })
    );

    expect(criado.situacao).toBe('Pendente');
    let loteAtual = await firstValueFrom(service.obterLotePorId(2));
    expect(loteAtual.quantLancamentos).toBe(2);
    expect(loteAtual.valor).toBe(1500);

    await firstValueFrom(
      service.atualizarLancamento(2, criado.id, {
        contaCorrente: '10203',
        nomeTitular: 'Carlos Eduardo Silva',
        valor: 750,
        historico: 'Ajuste Contábil',
        estorno: true,
        documento: 'DOC-TESTE-EDIT',
        pa: '0002 - PA Centro',
      })
    );
    loteAtual = await firstValueFrom(service.obterLotePorId(2));
    expect(loteAtual.valor).toBe(1750);

    const duplicado = await firstValueFrom(
      service.duplicarLancamento(2, criado.id)
    );
    expect(duplicado.documento).toBe('DOC-TESTE-EDIT-COPIA');
    loteAtual = await firstValueFrom(service.obterLotePorId(2));
    expect(loteAtual.quantLancamentos).toBe(3);
    expect(loteAtual.valor).toBe(2500);

    await firstValueFrom(service.excluirLancamento(2, duplicado.id));
    loteAtual = await firstValueFrom(service.obterLotePorId(2));
    expect(loteAtual.quantLancamentos).toBe(2);
    expect(loteAtual.valor).toBe(1750);
  });
});

