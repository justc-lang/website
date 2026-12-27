import { useEffect } from 'react'

import './App.css'
import logo from './assets/logo.svg'
import c from './assets/c.svg'
import outline from './assets/outline.svg'

function App() {
  const currentYear = new Date().getFullYear();
  useEffect(()=>{
    const offset = document.getElementById('justc')!;
    function upd() {
      const offsetX = offset.getBoundingClientRect().x - 32;
      for (const el of document.querySelectorAll('.autoX') as NodeListOf<HTMLElement>) {
        el.style.marginLeft = `${offsetX}px`;
        el.style.marginRight = `${offsetX}px`;
      }
      const el = document.querySelector('.pa')! as HTMLElement;
      el.style.width = `${offsetX}px`;
    }
    upd();
    window.onresize = upd;
    window.addEventListener('resize', upd);
  }, []);
  return (
    <>
      <article className='center' style={{paddingInline: '16px'}}>
        <div className='flex g1'>
          <div className='nr'>
            <h1 className='c' id='justc'>JUSTC</h1>
            <p className='rb c desc'>A powerful scripting language designed for automation.</p>
            <div className='flex2' style={{marginTop: '16px'}}>
              <a className='btn nw' data-text="Get started" href='/docs/'>Get started</a>
              <a className='btn2' data-text="News" href='/news/' style={{display: 'none'}}>News</a>
            </div>
          </div>
          <div id='logo'>
            <img src={logo} className='logo'/>
            <div className='i'>
              <div className='glow'><img src={c} className='logo deco'/></div>
              <img src={outline} className='logo deco outline'/>
              <img src={outline} className='logo deco outline2'/>
            </div>
          </div>
        </div>
        <div className='flex column white'>
          <div className='nr autoX'>
            <h2 className='c'>Why JUSTC?</h2>
            <hr style={{translate: '0px -16px'}} />
          </div>
          <div className='flex2 autoX ab af'>
            <div className='fc'>
              <h3>Runs Everywhere, Inluding the Web</h3>
              <p className='rb'>JUSTC supports Ubuntu Linux, Windows, Node.js and modern web browsers.<br /><mark>This website also runs on JUSTC.</mark></p>
            </div>
            <div className='fc fc2'>
              <h3>Endless Possibilities</h3>
              <p className='rb'>The standard library already includes and covers almost <mark className='nw'>everything you ever wanted and needed.</mark></p>
              <a className='pa'>Explore the standard library</a>
            </div>
          </div>
          <hr style={{opacity: 0, marginBlock: '8px'}} />
          <div className='flex2 autoX ab af'>
            <div className='fc'>
              <h3>Clean and Flexible Syntax</h3>
              <p className='rb'>Designed to make code easier to read, write and maintain. Or create complete chaos that no one will understand. <mark>Your choice.</mark></p>
            </div>
            <div className='fc fc2'>
              <h3>Faster than Your Ex</h3>
              <p className='rb'>Over 4,000 string-reversal operations on an 851,955-character string in under 5 minutes.<br /><mark className='nw'>Yes, we actually tested it.</mark></p>
            </div>
          </div>
        </div>
        <div className='flex column white'>
          <div className='nr autoX'>
            <h2 className='c' style={{alignContent:'center', width:'100%'}}>Beyond Infinity. <a href="https://juststudio.is-a.dev/" target="_blank"><mark>JustStudio.</mark></a></h2>
            <hr style={{translate: '0px -16px'}} />
          </div>
          <a href="https://juststudio.is-a.dev/" target="_blank" style={{alignSelf: 'center', mixBlendMode: 'screen'}} rel="noopener noreferrer">
            <img src="https://img.juststudio.is-a.dev/banner2.png" style={{maxHeight: '500px', maxWidth: '940px'}} alt="JustStudio. - a System Development Studio" className='autoS' />
          </a>
          <br />
          <a href="https://justc.is-a.dev/license.txt" target="_blank" style={{alignSelf: 'center'}} rel="noopener noreferrer">
            <code>Copyright &copy; 2025-{currentYear} JustStudio. All rights reserved.</code>
          </a>
        </div>
      </article>
    </>
  )
}

export default App
