import styled from "styled-components";

export const Form = styled.form`
    margin-top: 8px;
    padding: 24px 8px;
    color: #FFEBD9;

    div{
        display:flex;
        flex-direction: column;
        padding: 8px 0 0 0;

        h3{
            margin-bottom: 16px;
        }

        label{
            font-size: 14px;
            font-weight: 700;
            line-height: 100%;
            padding-bottom: 8px; 
        }
        input{
            padding: 8px;
            border: none;
        }
    }
`

export const Cep = styled.span`
    display: flex;
    justify-content: space-between;
    & > div{
        display: flex;
        flex-direction: column;
        width: 155px;
    }
`


export const CVV = styled(Cep)`
    display: flex;
    justify-content: space-between;
    & > div:nth-of-type(1){
        width: 228px;
    }
    & > div:nth-of-type(2){
        width: 87px;
    }
`

export const ContentButton = styled.div`
    width: 100%;
    display: flex;
    margin: 16px 0;

    button{
        margin: 0 0 8px 0 ;
    }
`

export const Success = styled.div`
    color: #FFEBD9;
    
    h3{
        margin: 16px  0 32px 0;
    }
`