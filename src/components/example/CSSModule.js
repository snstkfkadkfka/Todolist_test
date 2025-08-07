import React from 'react';
import styles from './CSSModule.module.scss';//한번만 해당하는 곳에 사용가능(해시# 값)/안그러면 충돌
//해당하는 곳에만 적용하고 싶을 떄 사용

function CSSModule(){
  console.log("styles :",styles)
  return(
    <>
    <div className={`${styles.wrapper} ${styles.inverted}`}>
      <h2>안녕히세요. 저는 <span className={'smetiong'}>CSS Module</span>입니다.</h2>
    </div>
    <div className={[styles.wrapper, styles.inverted].join(' ')}>
      <h2>안녕히세요. 저는 <span className={'smetiong'}>CSS Module</span>입니다.</h2>
    </div>
    </>
  )
}
export default CSSModule;