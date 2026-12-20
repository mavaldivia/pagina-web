// Geometría del hero: descenso de gradiente de f(x) = x² en un cuadro de 400 × 300.
// El guion con los números está en docs/guiones/hero-descenso.md.
export const hero = {
  originX: 200,
  originY: 270,
  scaleX: 40,
  scaleY: 12,
  edge: 4.5,
  start: 4,
  rate: 0.25,
  moves: 4,
} as const;

export function point(x: number) {
  return {
    cx: hero.originX + hero.scaleX * x,
    cy: hero.originY - hero.scaleY * x * x,
  };
}

// x en cada paso: x − tasa · f'(x), con f'(x) = 2x.
export function descentSteps(): number[] {
  const xs: number[] = [hero.start];
  for (let i = 0; i < hero.moves; i++) {
    const x = xs[i];
    xs.push(x - hero.rate * 2 * x);
  }
  return xs;
}

// La parábola como una curva de Bézier cúbica entre x = −edge y x = +edge.
export function curvePath(): string {
  const left = point(-hero.edge);
  const right = point(hero.edge);
  const controlY = hero.originY + hero.scaleY * hero.edge * hero.edge;
  const c1 = {
    x: left.cx + (2 / 3) * (hero.originX - left.cx),
    y: left.cy + (2 / 3) * (controlY - left.cy),
  };
  const c2 = {
    x: right.cx + (2 / 3) * (hero.originX - right.cx),
    y: right.cy + (2 / 3) * (controlY - right.cy),
  };
  return `M${left.cx} ${left.cy} C${c1.x} ${c1.y} ${c2.x} ${c2.y} ${right.cx} ${right.cy}`;
}
