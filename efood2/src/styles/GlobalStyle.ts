import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  :root{
    --primary: #E66767;
    --bg: #FFF8F2;
    --text: #333333;
  }
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family: Arial, Helvetica, sans-serif;background: var(--bg);color:var(--text)}
  a{text-decoration:none;color:inherit}
`