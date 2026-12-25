import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function useMotionPreference() {
  const reduce = useReducedMotion()
  const [ready,setReady] = useState(false)
  useEffect(() => setReady(true),[])
  return ready && reduce
}
