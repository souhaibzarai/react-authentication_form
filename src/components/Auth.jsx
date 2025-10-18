import React, { useEffect, useRef, useState } from 'react'
import CustomInput from './CustomInput'
import { areFieldsEmpty, isEmailTaken, arePasswordsMatching } from '../utils/validation.js'

const Auth = () => {
  const [usersList, setUsersList] = useState(() => {
    const saved = localStorage.getItem('users')
    return JSON.parse(saved) ?? []
  })

  const [loginModeActive, setLoginModeActive] = useState(true)
  const [passwordError, setPasswordError] = useState('')

  const nameInputRef = useRef()
  const emailInputRef = useRef()
  const passwordInputRef = useRef()
  const confirmPasswordInputRef = useRef()

  const signUp = () => {
    if (loginModeActive) return

    const userName = nameInputRef.current.value.trim()
    const email = emailInputRef.current.value.trim()
    const password = passwordInputRef.current.value.trim()
    const confirmPassword = confirmPasswordInputRef.current.value.trim()

    if (areFieldsEmpty(userName, email, password)) return

    if (!arePasswordsMatching(password, confirmPassword))
      return setPasswordError('Password value isn\'t the same!')
    else
      setPasswordError(null)

    if (isEmailTaken(usersList, email)) return alert('email already exist')

    const newUser = {
      id: Date.now(),
      name: userName,
      email: email,
      password: password,
    }
    console.log(newUser)
    setUsersList((prevUsers) => [
      ...prevUsers,
      newUser
    ])
    resetTextFields()

    setLoginModeActive(true)
  }

  const login = () => {
    if (!loginModeActive) return

    const email = emailInputRef.current.value.trim()
    const password = passwordInputRef.current.value.trim()

    if (areFieldsEmpty(email, password)) return

    const existingUser = usersList.some((user) => {
      return user.email === email && user.password === password;
    })

    if (existingUser) {
      alert('signed in successfully');
    } else {
      alert('email or password incorrect');
    }
    // resetTextFields()
  }

  const resetTextFields = () => {
    nameInputRef.current.value = ''
    emailInputRef.current.value = ''
    passwordInputRef.current.value = ''
    confirmPasswordInputRef.current.value = ''
  }

  useEffect(() => {
    localStorage.setItem(
      'users',
      JSON.stringify(usersList)
    )
  }, [usersList])

  return (
    <div className=' w-11/12 max-w-md p-7 bg-blue-100 rounded-2xl shadow-lg'>
      {/* ----- Header Title ----- */}
      <div className='flex mb-4 justify-center'>
        <h2 className='text-3xl  font-semibold text-indigo-700 text-center'> {loginModeActive ? 'Login' : 'Sign Up'}</h2>
      </div>

      {/* ----- Tabs controls ----- */}
      <div className='relative flex gap-2 border-1 border-l-sky-500 border-t-indigo-500 border-r-indigo-500 border-b-sky-500 rounded-3xl h-12'>
        <div className={`rounded-3xl h-full w-[50%] bg-linear-to-t from-sky-500 to-indigo-500 absolute z-0 duration-300 ${loginModeActive ? 'left-0' : 'ml-[50%]'}`}></div>
        <button className='flex-1 z-[1] outline-none' onClick={() => setLoginModeActive(true)}>Login</button>
        <button className='flex-1 z-[1] outline-none' onClick={() => setLoginModeActive(false)}>Sign Up</button>
      </div>

      {/* ----- Form Section ----- */}
      <form onSubmit={null}>
        {
          !loginModeActive && (
            <CustomInput type='text' placeholder='Name' id='name' key='name' ref={nameInputRef} />
          )
        }

        {/* ----- Shared Fields ----- */}
        <CustomInput type='text' placeholder='Email Address' id='emailAddress' key={'emailAddress'} ref={emailInputRef} />
        <CustomInput type='password' placeholder='Password' id='password' key='password' ref={passwordInputRef} />

        {/* ----- SignUp Field ----- */}
        {!loginModeActive && (
          <div className='grid gap-1'>
            <CustomInput type='password' placeholder='Confirm Password' id='confirmPassword' key='confirmPassword' ref={confirmPasswordInputRef} />
            {(passwordError !== '' || passwordError !== null) && <span>{passwordError}</span>}
          </div>
        )}

        {/* ----- Forget Psw for login ----- */}
        {loginModeActive && (
          <div>
            <p className='text-[18px] text-red-900'>Forget Password? <span className='cursor-pointer text-red-500'>Reset</span></p>
          </div>
        )}

        {/* ----- Shared Button ----- */}
        <button className='my-3 p-2 outline-none m-auto w-100 text-center border-1 border-indigo-200 rounded-xl bg-linear-to-t from-sky-500 to-indigo-500 text-black cursor-pointer' onClick={loginModeActive ? () => login() : () => signUp()}>
          {loginModeActive ? 'Login' : 'Sign Up'}
        </button>
        {/* ----- Switch Link ----- */}
        <div className='flex gap-2 items-center'>
          <p className='text-[18px]' >{loginModeActive ? 'Don\'t have an account' : 'Already have an account'}</p>
          <a className='text-[18px] cursor-pointer' onClick={() => setLoginModeActive(!loginModeActive)}>{loginModeActive ? 'Sign Up Now' : 'Login'}</a>
        </div>
      </form>
    </div>
  )
}

export default Auth