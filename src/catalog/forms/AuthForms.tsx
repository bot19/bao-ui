/**
 * Static reproductions of the Food Friends auth forms, for side-by-side
 * comparison in the catalog. Markup and class strings are copied from the
 * source files named on each specimen; state (step, errors, values) is fixed
 * per specimen instead of coming from react-hook-form, zod or the router.
 */
import {
  IconArrowLeft,
  IconEye,
  IconUserPlus,
} from '@tabler/icons-react'
import { useId, type ReactNode } from 'react'
import { BrandWordmark } from '@/components/brand/BrandLockup'
import { IconButton } from '@/components/ui/IconButton'

// ---------------------------------------------------------------- shared

/** components/auth/*: the back link both auth screens draw for themselves. */
const BACK_LINK_CLASS =
  'flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-neutral-600 hover:bg-neutral-100 hover:text-ink'

const LABEL_CLASS = 'block text-sm font-medium text-neutral-800'
const ERROR_CLASS = 'mt-1 text-sm text-red-700'
const HINT_CLASS = 'mt-1 text-xs text-neutral-500'

function AuthHeader({ title, subtitle }: { title: ReactNode; subtitle: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        {title}
        <p className="mt-2 text-sm text-neutral-600">{subtitle}</p>
      </div>
      <a href="#" aria-label="Back to map" className={BACK_LINK_CLASS} onClick={(e) => e.preventDefault()}>
        <IconArrowLeft size={20} stroke={1.75} />
      </a>
    </div>
  )
}

function ErrorText({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <p id={id} className={ERROR_CLASS} role="alert">
      {children}
    </p>
  )
}

// ---------------------------------------------------------------- signup

/** SignupForm.tsx TextField input. */
const SIGNUP_INPUT_CLASS =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-ink shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/40'

/** SignupForm.tsx password input: room on the right for the show/hide button. */
const SIGNUP_PASSWORD_CLASS =
  'block w-full rounded-md border border-neutral-300 bg-white py-2 pr-11 pl-3 text-base text-ink shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/40'

/** SignupForm.tsx friend code input: uppercase, tracked. */
const SIGNUP_FRIEND_CODE_CLASS =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base tracking-wider text-ink uppercase shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/40'

/** PlaceAutocomplete.tsx input, drawn here as a plain field with no dropdown. */
const PLACE_AUTOCOMPLETE_CLASS =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-ink shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/40 disabled:opacity-60'

/** SignupForm.tsx submit. */
const SIGNUP_SUBMIT_CLASS =
  'inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-3 py-2.5 text-sm font-medium text-white transition enabled:hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60'

type SignupErrors = {
  email?: string
  emailConfirm?: string
  username?: string
  password?: string
  homeLabel?: string
  friendCode?: string
}

/** The validation messages SignupForm shows, from features/auth/signupSchema.ts and its lookups. */
export const SIGNUP_ERRORS: Required<SignupErrors> = {
  email: 'Enter a valid email.',
  emailConfirm: 'Emails don’t match.',
  username: 'That username is taken.',
  password: 'Password must be at least 8 characters.',
  homeLabel: 'Pick a default location.',
  friendCode: 'Friend code must be 6 characters (A–Z, 1–9).',
}

function SignupTextField({
  id,
  label,
  type,
  value,
  error,
}: {
  id: string
  label: string
  type: 'email' | 'text'
  value?: string
  error?: string
}) {
  const errorId = `${id}-error`
  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        defaultValue={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={SIGNUP_INPUT_CLASS}
      />
      {error ? <ErrorText id={errorId}>{error}</ErrorText> : null}
    </div>
  )
}

/** components/auth/SignupForm.tsx, empty or with every field error showing. */
export function SignupFormSpecimen({ errors = {} }: { errors?: SignupErrors }) {
  const id = useId()
  const filled = Object.keys(errors).length > 0

  return (
    <div className="w-full max-w-[420px]">
      <AuthHeader
        title={<h1 className="font-display text-3xl tracking-tight text-ink">Sign up</h1>}
        subtitle="Create an account to join the map."
      />

      <form className="mt-8 space-y-5" noValidate onSubmit={(e) => e.preventDefault()}>
        <SignupTextField
          id={`${id}-email`}
          label="Email"
          type="email"
          value={filled ? 'ada@example' : undefined}
          error={errors.email}
        />
        <SignupTextField
          id={`${id}-email-confirm`}
          label="Confirm email"
          type="email"
          value={filled ? 'ada@example.com' : undefined}
          error={errors.emailConfirm}
        />
        <SignupTextField
          id={`${id}-username`}
          label="Username"
          type="text"
          value={filled ? 'ada' : undefined}
          error={errors.username}
        />

        <div>
          <label htmlFor={`${id}-password`} className={LABEL_CLASS}>
            Password
          </label>
          <div className="relative mt-1.5">
            <input
              id={`${id}-password`}
              type="password"
              defaultValue={filled ? 'short' : undefined}
              aria-invalid={Boolean(errors.password)}
              className={SIGNUP_PASSWORD_CLASS}
            />
            <IconButton
              aria-label="Show password"
              aria-pressed={false}
              className="absolute top-1/2 right-1 h-8 w-8 -translate-y-1/2"
            >
              <IconEye size={18} stroke={1.75} />
            </IconButton>
          </div>
          <p className={HINT_CLASS}>At least 8 characters, with letters and a number.</p>
          {errors.password ? <ErrorText>{errors.password}</ErrorText> : null}
        </div>

        <div>
          <label htmlFor={`${id}-home`} className={LABEL_CLASS}>
            Default location
          </label>
          <input
            id={`${id}-home`}
            type="text"
            placeholder="Suburb, city, neighbourhood…"
            className={PLACE_AUTOCOMPLETE_CLASS}
          />
          {errors.homeLabel ? <ErrorText>{errors.homeLabel}</ErrorText> : null}
        </div>

        <div>
          <label htmlFor={`${id}-friend-code`} className={LABEL_CLASS}>
            Friend code <span className="font-normal text-neutral-500">(optional)</span>
          </label>
          <input
            id={`${id}-friend-code`}
            type="text"
            spellCheck={false}
            defaultValue={filled ? 'BAO1' : undefined}
            aria-invalid={Boolean(errors.friendCode)}
            className={SIGNUP_FRIEND_CODE_CLASS}
          />
          <p className={HINT_CLASS}>Leave blank to add friends later.</p>
          {errors.friendCode ? <ErrorText>{errors.friendCode}</ErrorText> : null}
        </div>

        <button type="submit" className={SIGNUP_SUBMIT_CLASS}>
          <IconUserPlus size={18} stroke={1.75} />
          Sign up
        </button>

        <p className="text-center text-sm text-neutral-600">
          Already have an account?{' '}
          <a href="#" className="font-medium text-ink underline hover:text-neutral-700" onClick={(e) => e.preventDefault()}>
            Log in
          </a>
        </p>
      </form>
    </div>
  )
}

// ---------------------------------------------------------------- login

/** TempPasswordLoginForm.tsx Field input: adds disabled styles the signup field lacks. */
const LOGIN_INPUT_CLASS =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-ink shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/40 disabled:cursor-not-allowed disabled:bg-neutral-50 disabled:text-neutral-500'

const LOGIN_PRIMARY_CLASS =
  'inline-flex min-w-0 items-center justify-center rounded-md bg-ink px-3 py-2.5 text-sm font-medium text-white transition enabled:hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60'

const LOGIN_SECONDARY_CLASS =
  'inline-flex min-w-0 items-center justify-center rounded-md border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-800 transition enabled:hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-60'

const LOGIN_LINK_CLASS =
  'text-sm font-medium text-neutral-700 underline hover:text-ink disabled:cursor-not-allowed disabled:no-underline disabled:opacity-60'

export type LoginStep = 'choose' | 'password' | 'passcode'

/** The password error TempPasswordLoginForm shows for a short password. */
export const LOGIN_PASSWORD_ERROR = 'Enter at least 6 characters.'

function LoginField({
  id,
  label,
  type,
  value,
  error,
  disabled,
  inputMode,
  maxLength,
}: {
  id: string
  label: string
  type: 'email' | 'password' | 'text'
  value?: string
  error?: string
  disabled?: boolean
  inputMode?: 'numeric'
  maxLength?: number
}) {
  const errorId = `${id}-error`
  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        maxLength={maxLength}
        defaultValue={value}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={LOGIN_INPUT_CLASS}
        disabled={disabled}
      />
      {error ? <ErrorText id={errorId}>{error}</ErrorText> : null}
    </div>
  )
}

/** components/auth/TempPasswordLoginForm.tsx at one of its three steps. */
export function LoginFormSpecimen({
  step,
  passwordError,
}: {
  step: LoginStep
  passwordError?: string
}) {
  const id = useId()

  return (
    <div className="w-full max-w-[420px]">
      <AuthHeader title={<BrandWordmark as="h1" className="text-3xl" />} subtitle="Sign in to continue." />

      <form className="mt-8 space-y-5" noValidate onSubmit={(e) => e.preventDefault()}>
        <LoginField
          id={`${id}-email`}
          label="Email"
          type="email"
          value="ada@example.com"
          disabled={step === 'passcode'}
        />

        {step === 'password' ? (
          <LoginField
            id={`${id}-password`}
            label="Password"
            type="password"
            value={passwordError ? 'abc' : undefined}
            error={passwordError}
          />
        ) : null}

        {step === 'passcode' ? (
          <LoginField
            id={`${id}-passcode`}
            label="Passcode"
            type="text"
            inputMode="numeric"
            maxLength={6}
          />
        ) : null}

        {step === 'choose' ? (
          <div className="flex gap-2">
            <button type="button" className={`${LOGIN_SECONDARY_CLASS} flex-1 font-bold`}>
              Get passcode
            </button>
            <button type="button" className={`${LOGIN_SECONDARY_CLASS} flex-1 font-medium`}>
              Enter password
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            {/* Disabled as in the source until the password (6+) or passcode (6 digits) is valid;
                every specimen here shows an empty or too-short value. */}
            <button type="submit" disabled className={`${LOGIN_PRIMARY_CLASS} flex-[2]`}>
              Sign in
            </button>
            <button type="button" className={`${LOGIN_SECONDARY_CLASS} flex-1 font-medium`}>
              Back
            </button>
          </div>
        )}

        {step === 'passcode' ? (
          <p className="text-center">
            <button type="button" disabled className={LOGIN_LINK_CLASS}>
              Resend passcode (30s)
            </button>
          </p>
        ) : null}
      </form>
    </div>
  )
}
