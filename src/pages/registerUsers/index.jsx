import React, { useEffect } from 'react'
import Link from 'next/link'
import Layout from 'components/Layout'
import { useDispatch, useSelector } from 'react-redux'
import { fetchRegisterUsers } from '@dux/registerUsersSlice'
export { getServerSideProps } from 'lib/ssr'

const RegisterUSers = () => {
  const dispatch = useDispatch()
  const registerUsers = useSelector(state => state.registerUsers.data)
  useEffect(() => {
    dispatch(fetchRegisterUsers())
  }, [dispatch])

  return (
    <Layout pageTitle='registo de usuarios'>
      <h1>Usuarios</h1>
      <Link href='/registerUsers/new'>Nueva</Link>

      <ul>
        {registerUsers.map(({ _id, userName }) => {
          return (
            <li key={userName}>
              <Link
                href={`/projects/${_id}`}
              >
                {userName}
              </Link>
            </li>
          )
        })}
      </ul>
    </Layout>
  )
}

export default RegisterUSers
