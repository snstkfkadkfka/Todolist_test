import React from 'react';
import styled,{css} from 'styled-components';

const sizes={
  desktop:1200,
  tablet:760
}

const media = Object.keys(sizes).reduce((acc, lable)=>{
  acc[lable]=(...args) => css`
    @media (max-width : ${sizes[lable] / 16}em){
      ${css(...args)}
    }
  `;
  return acc;
},{});

const Box = styled.div`
  background-color:${props=>props.color || 'royalblue'};
  padding:2rem;
  display:flex;
  width:1200px;
  margin:0 auto;
  // @media (max-width : 1200px){
  //   width:760px; 
  // }
  // @media (max-width : 760px){
  //   width:100%;
  // }

  ${media.desktop`width:760px;`}
  ${media.tablet`width:100%;`}

`;
const Button = styled.button`
  background-color:#fff;
  color:#333;
  border-radius:4px;
  padding:0.5rem;
  display:flex;
  align-items:center;
  justify-content:center;
  box-sizing:border-box;
  font-size:1rem;
  font-weight:700;
  fransition:0.5s;
  &:hover{
    background-color:rgba(255,255,255,0.8);
  }
  ${props => 
    props.inverted &&
    css`
      background-color:#333;
      border:2px solid orange;
      color:#fff;
      &:hover{
        background-color:#fff;
        border:2px solid #333;
        color:#333;
      }
    `
  };
  & + button{
    margin-left:1rem;
  }
`;

const StyleComp=()=>{
  return(
    <Box color='black'> 
      <Button>Hello Styled component</Button>
      <Button inverted={'true'}>테두리만</Button>
    </Box>
  )
}
export default StyleComp;