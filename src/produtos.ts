export type Produto = {
  nome: string;
  preco: number;
};

export const produtos: Produto[] = [
  { nome: 'Caderno', preco: 18.90 },
  { nome: 'Caneta', preco: 3.50 },
  { nome: 'Lápis', preco: 2.25 },
];

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function formatarPreco(valor: number): string {
  return moeda.format(valor);
}

export function lerQuantidade(texto: string | undefined): number {
  if (typeof texto !== 'string' || !/^\d+$/.test(texto.trim())) return NaN;
  const numero = Number(texto);
  return Number.isSafeInteger(numero) && numero > 0 ? numero : NaN;
}

export function totalEmCentavos(produto: Produto, quantidade: number): number {
  return Math.round(produto.preco * 100) * quantidade;
}
