import React, { useId } from 'react';
import styled from 'styled-components';

const DivBox = styled.div`
  padding:20px 30px; border:5px solid royalblue; margin-top:20px;
  color:${props => props.color};
  input{
  outline:none;
    &:focus{
      border:2px solid royalblue;
    };
  };
`;

function Integrity(){
  const id =  useId();
  console.log(id)
  return(
    <DivBox color='orange'>
      <label htmlFor={`${id}-name`}>이름</label>
      <input id={`${id}-name`} />
      <label htmlFor={`${id}-age`}>이름</label>
      <input id={`${id}-age`} />
    </DivBox>
  )
}

export default Integrity;