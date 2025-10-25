import Account from '../components/Account'
import '../styles/pages/User.scss'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { saveUserProfile } from '../services/userProfile'
import { selectUser } from '../features/auth/authSelectors'

export default function User() {
  const user = useSelector(selectUser)
  const token = useSelector((s) => s.auth.accessToken)
  const firstName = user?.firstName || ''
  const lastName = user?.lastName || ''
  const [firstNameValue, setFirstNameValue] = useState('')
  const [lastNameValue, setLastNameValue] = useState('')

  const handleCancel = () => {
    setFirstNameValue('')
    setLastNameValue('')
  }

  const handleSave = async () => {
    const { ok, message } = await saveUserProfile({
      firstNameValue,
      lastNameValue,
      firstName,
      lastName,
      token,
      user,
    })
    if (ok) {
      setFirstNameValue('')
      setLastNameValue('')
    }
    alert(message)
  }
  return (
    <main className="main bg-dark">
      <div className="header">
        <h1>Welcome back <br></br>{firstName} {lastName}</h1>
        <div className="identity-container">
          <div className="small-container left">
            <input
              type="text"
              name="first-name"
              id="first-name"
              placeholder={firstName}
              value={firstNameValue}
              onChange={(e) => setFirstNameValue(e.target.value)}
            />
            <button className="edit-button" id="save" type="button" onClick={handleSave}>
              Save
            </button>
          </div>
          <div className="small-container right">
            <input
              type="text"
              name="last-name"
              id="last-name"
              placeholder={lastName}
              value={lastNameValue}
              onChange={(e) => setLastNameValue(e.target.value)}
            />
            <button className="edit-button" id="cancel" type="button" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </div>
      </div>
      <h2 className="sr-only">Accounts</h2>
      <Account
        title="Argent Bank Checking (x8349)"
        amount="$2,082.79"
        description="Available Balance"
      />
      <Account
        title="Argent Bank Savings (x6712)"
        amount="$10,928.42"
        description="Available Balance"
      />
      <Account
        title="Argent Bank Credit Card (x8349)"
        amount="$184.30"
        description="Current Balance"
      />
    </main>
  );
}
