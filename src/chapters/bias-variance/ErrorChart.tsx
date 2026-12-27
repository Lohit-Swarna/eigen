/** U-shaped test-error curve with its bias², variance and noise components (log scale). */
export function ErrorChart({
  curve,
  noiseVar,
  degree,
}: {
  curve: { degree: number; bias2: number; variance: number; total: number }[]
  noiseVar: number
  degree: number
}) {
  const W = 300
  const H = 170
  const pad = { l: 34, r: 10, t: 12, b: 24 }
  const maxD = curve.length - 1
  const lo = -2.3
  const hi = 1
  const xs = (d: number) => pad.l + (d / maxD) * (W - pad.l - pad.r)
  const ys = (v: number) => {
    const l = Math.log10(Math.max(v, 10 ** lo))
    return pad.t + (1 - (Math.min(l, hi) - lo) / (hi - lo)) * (H - pad.t - pad.b)
  }
  const path = (key: 'bias2' | 'variance' | 'total') => curve.map((c, i) => `${i ? 'L' : 'M'}${xs(c.degree).toFixed(1)},${ys(c[key]).toFixed(1)}`).join('')
  const best = curve.reduce((a, b) => (b.total < a.total ? b : a))
  return (
    <svg className="svg-chart" viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`Test error by polynomial degree. The lowest expected error is at degree ${best.degree}.`}>
      {[0.01, 0.1, 1, 10].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={W - pad.r} y1={ys(v)} y2={ys(v)} stroke="rgba(255,255,255,.07)" />
          <text x={pad.l - 6} y={ys(v) + 3} textAnchor="end">
            {v}
          </text>
        </g>
      ))}
      {curve.map((c) => (
        <text key={c.degree} x={xs(c.degree)} y={H - 8} textAnchor="middle">
          {c.degree % 2 === 0 ? c.degree : ''}
        </text>
      ))}
      <line x1={pad.l} x2={W - pad.r} y1={ys(noiseVar)} y2={ys(noiseVar)} stroke="#7c829f" strokeDasharray="4 4" />
      <path d={path('bias2')} fill="none" stroke="#5ce1ff" strokeWidth={2} />
      <path d={path('variance')} fill="none" stroke="#ffb86b" strokeWidth={2} />
      <path d={path('total')} fill="none" stroke="#ffffff" strokeWidth={2.5} />
      <line x1={xs(degree)} x2={xs(degree)} y1={pad.t} y2={H - pad.b} stroke="#c084fc" strokeWidth={1.5} />
      <circle cx={xs(best.degree)} cy={ys(best.total)} r={4} fill="#5eead4" />
    </svg>
  )
}
