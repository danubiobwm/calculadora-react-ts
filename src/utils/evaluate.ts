export function evaluateExpression(expr: string): string {
  if (!expr.trim()) return '0'


  const sanitized = expr
    .replace(/×/g, '*')
    .replace(/÷/g, '/')


  try {
    // Parser simples usando Function (controlado)
    const result = Function(`"use strict"; return (${sanitized})`)()
    return String(Number(result))
  } catch (e) {
    return 'Erro'
  }
}