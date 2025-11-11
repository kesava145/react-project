import React from 'react'

const Login = ({props}) => {

    let register= props ? null : <button className='register-btn' > Register </button>

  return (
    <form className='frm'>
        <input className='user' type="text" placeholder='username' />
        <input className='password' type ="password" placeholder='password' />
        <button className='submitButton'>Submit</button>
        {register}
    </form>
  )
}

export default Login
