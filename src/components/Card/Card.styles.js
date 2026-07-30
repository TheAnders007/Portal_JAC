import styled from "styled-components";

export const CardImg = styled.img`
    width: 650px;
    box-shadow: 0 5px 5px rgba(146, 83, 83, 0.25);
    border-radius: 20px; 
    max-width: 90%;
    transition: transform 1s, box-shadow 1s;
    
    &:hover {
        transform: translateY(-10px);
        box-shadow: 0 15px 5px rgba(146, 83, 83, 0.25);
        cursor: pointer;
    }
`