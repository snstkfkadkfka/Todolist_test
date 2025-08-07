import React, { useState } from "react";
import styled from './Listkey.module.scss';

function ListKey(){
  const [inputValue,setInputValue]=useState('');
  const [list,setList]=useState(['영화보기','맛집 찾아가기']);

  const onChangeHnadler=(e)=>{
    setInputValue(e.target.value);
  };
  const addTodoList =()=>{
    setList(prevLIst =>{
      return[inputValue,...prevLIst]
    });
    setInputValue('');
  };
  return(
    <div className={styled.ListKey}>{/* css모듈방식 */}
      <input 
        value={inputValue} 
        onChange={onChangeHnadler}
      />
      <button onClick={addTodoList} className="btn">추가</button>
      <ul className={styled.List}>
        {
          list.map((item,index)=>{//고유번호 사용
            return(
              <div key={item}>
                <li>{item}</li>
                <input />
              </div>
            )
          })
        }
      </ul>
    </div>
  )
}

export default ListKey;