import { useState } from 'react'
import Section1 from './Components/Section1/Section1'



function App() {

  const users = [
    {
      img: 'https://images.unsplash.com/photo-1739967350392-7967c8f4ee0a?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWwlMjBnaXJsfGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500',
      intro: '',
      color: 'blue',
      tag: 'Satiesfied',
    },
    {
      img: 'https://images.unsplash.com/photo-1721545405034-545b7cf85dbb?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDZ8fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=500',
      intro: '',
      color: 'indigo',
      tag: 'UnderServed',
    },
    {
      img: 'https://plus.unsplash.com/premium_photo-1673757120943-a6d3b9a3f435?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDEyfHx8ZW58MHx8fHx8&auto=format&fit=crop&q=60&w=500',
      intro: '',
      color: 'Teal',
      tag: 'Underbanked',
    },
    {
      img: 'https://images.unsplash.com/photo-1611601679655-7c8bc197f0c6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=464',
      intro: '',
      color: 'black',
      tag: 'Satiesfied',
    },
    {
      img: 'https://images.unsplash.com/photo-1576828831022-ca41d3905fb7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=423',
      intro: '',
      color: 'indigo',
      tag: 'UnderServed',
    },
    {
      img: 'https://images.unsplash.com/photo-1621786030484-4c855eed6974?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387',
      intro: '',
      color: 'Teal',
      tag: 'Underbanked',
    }
  ]

  return (
    <>
      <Section1 users={users} />

    </>
  )
}

export default App
