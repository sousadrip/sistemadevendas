import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Trash2, Plus, Trash } from 'lucide-react';
import { toast } from 'sonner';

interface Venda {
  id: number;
  vendedor: string;
  valor: number;
  desconto: number;
  valorComDesconto: number;
  dataCadastro: string;
}

export default function Home() {
  const [vendas, setVendas] = useState<Venda[]>([]);
  const [nomeVendedor, setNomeVendedor] = useState('');
  const [valorVenda, setValorVenda] = useState('');
  const [proximoId, setProximoId] = useState(1);

  // Formatar data e hora
  const formatarData = (data: Date): string => {
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    const horas = String(data.getHours()).padStart(2, '0');
    const minutos = String(data.getMinutes()).padStart(2, '0');
    const segundos = String(data.getSeconds()).padStart(2, '0');
    return `${dia}/${mes}/${ano} ${horas}:${minutos}:${segundos}`;
  };

  // Adicionar venda
  const adicionarVenda = () => {
    // Validações
    if (!nomeVendedor.trim()) {
      toast.error('Por favor, preencha o nome do vendedor!');
      return;
    }

    if (!valorVenda.trim()) {
      toast.error('Por favor, preencha o valor da venda!');
      return;
    }

    const valor = parseFloat(valorVenda);
    if (isNaN(valor) || valor <= 0) {
      toast.error('O valor da venda deve ser um número válido e maior que zero!');
      return;
    }

    // Calcular desconto (10%)
    const desconto = valor * 0.1;
    const valorComDesconto = valor - desconto;

    // Criar nova venda
    const novaVenda: Venda = {
      id: proximoId,
      vendedor: nomeVendedor.trim(),
      valor: valor,
      desconto: desconto,
      valorComDesconto: valorComDesconto,
      dataCadastro: formatarData(new Date()),
    };

    // Adicionar à lista
    setVendas([...vendas, novaVenda]);
    setProximoId(proximoId + 1);

    // Limpar formulário
    setNomeVendedor('');
    setValorVenda('');

    toast.success('Venda cadastrada com sucesso!');
  };

  // Remover venda específica
  const removerVenda = (id: number) => {
    setVendas(vendas.filter(venda => venda.id !== id));
    toast.success('Venda removida!');
  };

  // Remover última venda
  const removerUltimo = () => {
    if (vendas.length === 0) {
      toast.error('Não há vendas para remover!');
      return;
    }

    if (confirm('Deseja realmente remover a última venda cadastrada?')) {
      const ultimaVenda = vendas[vendas.length - 1];
      setVendas(vendas.slice(0, -1));
      toast.success(`Venda #${ultimaVenda.id} removida!`);
    }
  };

  // Limpar todas as vendas
  const limparTodas = () => {
    if (vendas.length === 0) {
      toast.error('A lista já está vazia!');
      return;
    }

    if (confirm('Deseja realmente remover TODAS as vendas cadastradas?')) {
      setVendas([]);
      toast.success('Todas as vendas foram removidas!');
    }
  };

  // Permitir Enter para adicionar venda
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      adicionarVenda();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            💼 Sistema de Cadastro de Vendas
          </h1>
          <p className="text-slate-600">
            Gerencie suas vendas com desconto automático de 10%
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Formulário */}
          <Card className="lg:col-span-1 p-6 border-slate-200 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              📝 Nova Venda
            </h2>

            <div className="space-y-4">
              <div>
                <Label htmlFor="vendedor" className="text-sm font-medium text-slate-700">
                  Nome do Vendedor
                </Label>
                <Input
                  id="vendedor"
                  type="text"
                  placeholder="Digite o nome..."
                  value={nomeVendedor}
                  onChange={(e) => setNomeVendedor(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="mt-1 border-slate-300"
                />
              </div>

              <div>
                <Label htmlFor="valor" className="text-sm font-medium text-slate-700">
                  Valor da Venda (R$)
                </Label>
                <Input
                  id="valor"
                  type="number"
                  placeholder="Ex: 100.00"
                  value={valorVenda}
                  onChange={(e) => setValorVenda(e.target.value)}
                  onKeyPress={handleKeyPress}
                  step="0.01"
                  min="0"
                  className="mt-1 border-slate-300"
                />
              </div>

              <Button
                onClick={adicionarVenda}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Venda
              </Button>
            </div>
          </Card>

          {/* Tabela de Vendas */}
          <div className="lg:col-span-2">
            <Card className="p-6 border-slate-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-slate-900">
                  📊 Vendas Cadastradas
                </h2>
                <span className="text-sm font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                  Total: {vendas.length}
                </span>
              </div>

              {vendas.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-slate-500 mb-4">Nenhuma venda cadastrada ainda</p>
                  <p className="text-sm text-slate-400">
                    Preencha o formulário ao lado para adicionar uma venda
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b-2 border-slate-200">
                        <th className="text-left py-3 px-3 font-semibold text-slate-700">ID</th>
                        <th className="text-left py-3 px-3 font-semibold text-slate-700">Vendedor</th>
                        <th className="text-right py-3 px-3 font-semibold text-slate-700">Valor</th>
                        <th className="text-right py-3 px-3 font-semibold text-slate-700">Desconto (10%)</th>
                        <th className="text-right py-3 px-3 font-semibold text-slate-700">Com Desconto</th>
                        <th className="text-left py-3 px-3 font-semibold text-slate-700">Data de Cadastro</th>
                        <th className="text-center py-3 px-3 font-semibold text-slate-700">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {vendas.map((venda, index) => (
                        <tr
                          key={venda.id}
                          className={`border-b border-slate-100 hover:bg-slate-50 transition-colors ${
                            index % 2 === 0 ? 'bg-white' : 'bg-slate-50'
                          }`}
                        >
                          <td className="py-3 px-3 font-medium text-slate-900">#{venda.id}</td>
                          <td className="py-3 px-3 text-slate-700">{venda.vendedor}</td>
                          <td className="py-3 px-3 text-right text-slate-700">
                            R$ {venda.valor.toFixed(2)}
                          </td>
                          <td className="py-3 px-3 text-right text-slate-700">
                            R$ {venda.desconto.toFixed(2)}
                          </td>
                          <td className="py-3 px-3 text-right font-semibold text-green-600">
                            R$ {venda.valorComDesconto.toFixed(2)}
                          </td>
                          <td className="py-3 px-3 text-slate-600 text-xs">
                            {venda.dataCadastro}
                          </td>
                          <td className="py-3 px-3 text-center">
                            <button
                              onClick={() => removerVenda(venda.id)}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-md text-red-600 hover:bg-red-50 transition-colors"
                              title="Remover venda"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>

            {/* Botões de Ação */}
            {vendas.length > 0 && (
              <div className="flex gap-3 mt-4">
                <Button
                  onClick={removerUltimo}
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  ➖ Remover Último
                </Button>
                <Button
                  onClick={limparTodas}
                  variant="destructive"
                  className="flex-1 bg-red-600 hover:bg-red-700"
                >
                  <Trash className="w-4 h-4 mr-2" />
                  Limpar Tudo
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Resumo de Estatísticas */}
        {vendas.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
            <Card className="p-4 border-slate-200 shadow-sm bg-white">
              <p className="text-sm text-slate-600 mb-1">Total de Vendas</p>
              <p className="text-2xl font-bold text-slate-900">{vendas.length}</p>
            </Card>
            <Card className="p-4 border-slate-200 shadow-sm bg-white">
              <p className="text-sm text-slate-600 mb-1">Valor Total</p>
              <p className="text-2xl font-bold text-slate-900">
                R$ {vendas.reduce((sum, v) => sum + v.valor, 0).toFixed(2)}
              </p>
            </Card>
            <Card className="p-4 border-slate-200 shadow-sm bg-white">
              <p className="text-sm text-slate-600 mb-1">Total em Descontos</p>
              <p className="text-2xl font-bold text-orange-600">
                R$ {vendas.reduce((sum, v) => sum + v.desconto, 0).toFixed(2)}
              </p>
            </Card>
            <Card className="p-4 border-slate-200 shadow-sm bg-white">
              <p className="text-sm text-slate-600 mb-1">Valor com Desconto</p>
              <p className="text-2xl font-bold text-green-600">
                R$ {vendas.reduce((sum, v) => sum + v.valorComDesconto, 0).toFixed(2)}
              </p>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
