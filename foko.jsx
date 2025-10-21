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
}export default function PropsDemo() {
  const [cards] = useState([
    { id: 1, heading: 'blood strike', subHeading: 'First person shooter', content: 'This is a very competitive game', bgColor: 'green' },
    { id: 2, heading: 'Free fire', subHeading: 'Third person shooter', content: 'This is a very childish game.', bgColor: '#e8f5e9', ver:'bello' },
    { id: 3, heading: 'Call of duty', subHeading: 'Both Fps & ttp', content: 'the most played game in the world ', bgColor: 'green' },
    { id:5, heading: 'Remabs.,', subHeading: 'A gamer ', content: 'On tiktok and instagram.', bgColor: '#f3e5f5' },
    { id: 4, heading: 'Delta force', subHeading: 'A Fps', content: 'wish to play .', bgColor: 'green' },
  ])
  return (
    <div style={{ padding: 16 }}>
      <h2>Remabs</h2>
      <Counter initial={0} />
      <div style={{ display: 'flex', gap: 12 }}>
        {cards.map(card => (
          <Remabs key={card.id} cardData={card} />
        ))}
      </div>
    </div>
  )
}