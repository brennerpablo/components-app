export type Ponto = { x: number; y: number };

export function dominioDaSerie(valores: number[]): [number, number] | null {
  if (valores.length === 0) return null;
  const min = Math.min(...valores);
  const max = Math.max(...valores);
  const folga = max > min ? (max - min) * 0.12 : Math.max(Math.abs(max) * 0.05, 0.5);
  return [min - folga, max + folga];
}

export function numeroDaSerie(valor: unknown): number | null {
  if (valor == null || valor === "") return null;
  const n = Number(valor);
  return Number.isFinite(n) ? n : null;
}

export function trechosDaSerie(valores: (number | null)[], dominio: [number, number]): Ponto[][] {
  const [min, max] = dominio;
  const passo = valores.length > 1 ? 100 / (valores.length - 1) : 0;
  const trechos: Ponto[][] = [[]];
  valores.forEach((valor, i) => {
    if (valor == null) {
      trechos.push([]);
      return;
    }
    trechos[trechos.length - 1].push({ x: i * passo, y: 100 - ((valor - min) / (max - min)) * 100 });
  });
  return trechos.filter((trecho) => trecho.length > 1);
}

function inclinacoes(pontos: Ponto[]): number[] {
  const retas = pontos.slice(1).map((p, i) => (p.y - pontos[i].y) / (p.x - pontos[i].x));
  return pontos.map((_, i) => {
    const antes = retas[i - 1];
    const depois = retas[i];
    if (antes == null) return depois;
    if (depois == null) return antes;
    return antes * depois <= 0 ? 0 : (2 * antes * depois) / (antes + depois);
  });
}

const casas = (n: number) => Number(n.toFixed(2));

export function curvaDoTrecho(pontos: Ponto[]): string {
  const m = inclinacoes(pontos);
  const curvas = pontos.slice(1).map((p, i) => {
    const anterior = pontos[i];
    const terco = (p.x - anterior.x) / 3;
    const controle = [anterior.x + terco, anterior.y + m[i] * terco, p.x - terco, p.y - m[i + 1] * terco, p.x, p.y];
    return `C${controle.map(casas).join(" ")}`;
  });
  return `M${casas(pontos[0].x)} ${casas(pontos[0].y)}${curvas.join("")}`;
}

export function areaDoTrecho(pontos: Ponto[]): string {
  return `${curvaDoTrecho(pontos)}L${casas(pontos[pontos.length - 1].x)} 100L${casas(pontos[0].x)} 100Z`;
}
