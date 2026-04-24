import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React  from 'react'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <App />
  </StrictMode>,
)
/*
const reactElement=React.createElement(
  'a',
  {href: 'https://google.com',target:'_blank'},
  'click here'
)
ReactDOM.createRoot(document.getElementById('root')).
render(
  <StrictMode>
    {reactElement}
  </StrictMode>
)
  */
 /* {username }-expression h ye */
 /*import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'

const reactElement = React.createElement(
  'a',
  {
    href: 'https://google.com',
    target: '_blank',
  },
  'Click here'
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {reactElement}
  </StrictMode>
) */
