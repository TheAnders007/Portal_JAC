import styled from "styled-components";

export const Summary = styled.div`
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

export const BtnChevron = styled.button`
    border: none;
    background: none;
    display: flex;
    align-items: center;
    margin-right: 16px;
    
    &:hover {
        cursor: pointer;
    }
`

export const InfosPecaCard = styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    margin-left: 24px;
`