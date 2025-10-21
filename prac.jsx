import React, { useState } from 'react'
export const Remabs = ({ cardData }) => {
  const { id, heading, subHeading, content,ver } = cardData;
  return (
    <div style={{
      flex: 1,
    
      padding: 12,
      borderRadius: 8,
      margin: 8,
    }}>
      <span style={{ fontSize: 12, color: '#555' }}>ID: {id}</span>
      <h3 style={{ margin: '6px 0' }}>{heading}</h3>
      <h4 style={{ margin: '4px 0', color: '#333' }}>{subHeading}</h4>
      <p style={{ marginTop: 8 }}>{content}</p>
      <p>{ver}</p>
    </div>
  )
}

// A small counter component that correctly uses hooks (component name starts with uppercase)
export const Counter = ({ initial = 0 }) => {
  const [count, setCount] = useState(initial)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
      <button onClick={() => setCount(c => c - 1)}>-</button>
      <strong>{count}</strong>
      <button onClick={() => setCount(c => c + 1)}>+</button>
    </div>
  )
}

// Parent demo component: provides sample data and renders FeatureCard components
