'use client'

import { useState } from 'react'
import { TaskDashboard, Walkthrough } from '@/components/task-dashboard'

export default function Page() {
  const [showWalkthrough, setShowWalkthrough] = useState(false)

  if (showWalkthrough) {
    return <><Walkthrough /><button className="walkthrough-switch" onClick={() => setShowWalkthrough(false)}>Open task workspace</button></>
  }

  return <><TaskDashboard /><button className="product-link" onClick={() => setShowWalkthrough(true)}>Part 2 · Take Data walkthrough <span>↗</span></button></>
}
