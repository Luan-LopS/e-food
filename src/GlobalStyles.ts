import { createGlobalStyle } from "styled-components";
import styled from "styled-components";

export const GlobalStyle = createGlobalStyle`
*{
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    list-style: none;
    font-family: 'Roboto', sans-serif;
    text-decoration: none;
}
` 

export const ContainerUl = styled.main<{home:boolean}>`
    max-width: 1024px;
    width: 100%;
    margin: 80px auto 120px;
    display: grid;
    grid-template-columns: ${(props)=>(props.home ? '1fr 1fr' : '1fr 1fr 1fr')};
    gap: ${(props)=>(props.home ? '42px 80px' : '32px')};
`

export const Card = styled.div<{$home:boolean}>`
    width: ${({ $home }) =>($home  ? '472px': '320px')};
    height: ${({$home}) => ($home ? '398px' : '338px')};
    min-height: 100%;
    color: ${({$home})=>($home ? '#E66767': '#FFEBD9')};
    background-color: ${({$home})=> ($home ? '': '#E66767')};
`
export const CardImg = styled.div<{image: string}>`
    background-image: url(${(props)=>(props.image || '')});
    background-size: cover;
    width: 472px;
    height: 217px;
    padding: 16px;
    position: relative
`

export const CardBody = styled.div<{home: boolean}>`
    padding: 8px 8px;
    border: ${({ home })=> home ? `1px solid #E66767` :  'none'};
    border-top: none;
    margin: 0;
    position:  relative;

    &.button{
        position: fixed;
        bottom:0;
    }
`

export const CardHeader = styled.header<{$home:boolean}>`
    font-size: ${({$home})=>($home ? '18px': '14px')} ;
    font-weight: 700;
    margin-bottom: ${({$home})=>($home ? '16px': '8px')} ;
    display: flex;
    justify-content: space-between;
`

export const P = styled.p`
    font-size: 14px;
    font-weight: 400;
    line-height: 20px;
    letter-spacing: 0;
    padding: 8px 0 12px 0;
`