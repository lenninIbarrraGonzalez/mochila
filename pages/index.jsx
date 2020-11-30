import React from 'react'
import PropTypes from 'prop-types'
import Layout from 'components/Layout'
import { getCurrentUser } from 'lib/auth0'

const Home = ({ user }) => {
  return (
    <Layout user={user}>
      <div>
        <p>Hello</p>
      </div>
    </Layout>
  )
}

Home.propTypes = {
  user: PropTypes.object
}

export async function getServerSideProps ({ req, res }) {
  const user = await getCurrentUser(req)
  return { props: { user: user } }
}

export default Home
