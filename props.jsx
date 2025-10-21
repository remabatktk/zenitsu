import React, { useState } from 'react'

export const FeatureCard = ({ cardData }) => {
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
export default function PropsDemo() {
  const [cards] = useState([
    { id: 1, heading: 'Fast', subHeading: 'Speed matters', content: 'This feature is very fast.', bgColor: '#e3f2fd' },
    { id: 2, heading: 'Secure', subHeading: 'Safety first', content: 'This feature keeps data safe.', bgColor: '#e8f5e9', ver:'bello' },
    { id: 3, heading: 'Reliable', subHeading: 'Always on', content: 'This feature rarely fails.', bgColor: '#fff3e0' },
    { id:5, heading: 'bolable.,', subHeading: 'grinting acolade', content: 'this is a bolable feature.', bgColor: '#f3e5f5' },
    { id: 4, heading: 'User-Friendly', subHeading: 'Easy to use', content: 'This feature has an intuitive interface.', bgColor: '#fce4ec' },
  ])

  return (
    <div style={{ padding: 16 }}>
      <h2>Feature Cards</h2>
      <Counter initial={0} />
      <div style={{ display: 'flex', gap: 12 }}>
        {cards.map(card => (
          <FeatureCard key={card.id} cardData={card} />
        ))}
      </div>
    </div>
  )
}