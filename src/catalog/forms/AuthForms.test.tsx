import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import {
  LOGIN_PASSWORD_ERROR,
  LoginFormSpecimen,
  SIGNUP_ERRORS,
  SignupFormSpecimen,
} from './AuthForms'

const alerts = (html: string) => html.match(/role="alert"/g)?.length ?? 0

describe('signup specimen', () => {
  it('shows no errors when empty', () => {
    const html = renderToStaticMarkup(<SignupFormSpecimen />)
    expect(alerts(html)).toBe(0)
    expect(html).toContain('Create an account to join the map.')
  })

  it('shows every field error in the error state', () => {
    const html = renderToStaticMarkup(<SignupFormSpecimen errors={SIGNUP_ERRORS} />)
    for (const message of Object.values(SIGNUP_ERRORS)) {
      expect(html).toContain(message)
    }
    expect(alerts(html)).toBe(Object.keys(SIGNUP_ERRORS).length)
  })
})

describe('login specimen', () => {
  it('offers both methods at the choose step', () => {
    const html = renderToStaticMarkup(<LoginFormSpecimen step="choose" />)
    expect(html).toContain('Get passcode')
    expect(html).toContain('Enter password')
    expect(html).not.toContain('Sign in<')
  })

  it('adds a password field at the password step', () => {
    const html = renderToStaticMarkup(<LoginFormSpecimen step="password" />)
    expect(html).toContain('type="password"')
    expect(alerts(html)).toBe(0)
  })

  it('locks the email and adds a numeric passcode at the passcode step', () => {
    const html = renderToStaticMarkup(<LoginFormSpecimen step="passcode" />)
    expect(html).toMatch(/type="email"[^>]*disabled/)
    expect(html).toContain('inputMode="numeric"')
    expect(html).toContain('Resend passcode')
  })

  it('shows the password error', () => {
    const html = renderToStaticMarkup(
      <LoginFormSpecimen step="password" passwordError={LOGIN_PASSWORD_ERROR} />,
    )
    expect(html).toContain(LOGIN_PASSWORD_ERROR)
    expect(alerts(html)).toBe(1)
  })
})
