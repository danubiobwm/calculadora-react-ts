import { useCallback, useState, useEffect } from 'react'
import { evaluateExpression } from '../utils/evaluate'
import { v4 as uuidv4 } from 'uuid'
import type { HistoryItem } from '../types'


export default function useCalculatorLogic() {
  const [expression, setExpression] = useState('')
  const [result, setResult] = useState('')
  const [history, setHistory] = useState<HistoryItem[]>([])


  const append = useCallback((s: string) => setExpression(e => e + s), [])
  const clear = useCallback(() => { setExpression(''); setResult('') }, [])
  const backspace = useCallback(() => setExpression(e => e.slice(0, -1)), [])
  const compute = useCallback(() => {
    const res = evaluateExpression(expression || '0')
    setResult(res)
    setHistory(h => [{ id: uuidv4(), expression: expression || '0', result: res }, ...h].slice(0, 200))
  }, [expression])


  // keyboard support
  useEffect(() => {
    const mapKey = (ev: KeyboardEvent) => {
      const k = ev.key
      if (/^[0-9]$/.test(k)) { append(k); return }
      if (k === '.') { append('.'); return }
      if (k === '+' || k === '-') { append(k); return }
      if (k === '*' || k === 'x' || k === 'X') { append('×'); return }
      if (k === '/') { append('÷'); return }
      if (k === 'Enter') { ev.preventDefault(); compute(); return }
      if (k === 'Backspace') { backspace(); return }
      if (k === 'Escape') { clear(); return }
    }
    window.addEventListener('keydown', mapKey)
    return () => window.removeEventListener('keydown', mapKey)
  }, [append, backspace, compute, clear])


  return { expression, result, history, append, clear, backspace, compute, setHistory }
}