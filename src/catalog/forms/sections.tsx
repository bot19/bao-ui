/**
 * The Organisms page's form sections: one per form, each holding two to four
 * specimens (see the constitution's ground rules). The catalog renders these
 * and builds its section nav from them, and sections.test.tsx holds them to
 * the limit.
 */
import type { ReactNode } from 'react'
import {
  LOGIN_PASSWORD_ERROR,
  LoginFormSpecimen,
  SIGNUP_ERRORS,
  SignupFormSpecimen,
} from './AuthForms'
import {
  MANUAL_PLACE_NAME_ERROR,
  ManualPlaceFormSpecimen,
  REVIEW_ERRORS,
  ReviewFormSpecimen,
  SAVE_ERRORS,
  SavePlaceFormSpecimen,
} from './ReviewForms'

export type FormSpecimen = { name: string; source: string; element: ReactNode }

export type FormSection = {
  id: string
  title: string
  note?: string
  specimens: FormSpecimen[]
}

const signup = 'components/auth/SignupForm.tsx'
const login = 'components/auth/TempPasswordLoginForm.tsx'
const review = 'components/review/ReviewForm.tsx'
const save = 'components/review/SavePlaceForm.tsx'
const manual = 'components/review/ManualPlaceForm.tsx'

export const FORM_SECTIONS: FormSection[] = [
  {
    id: 'forms-signup',
    title: 'Forms · Signup',
    note: 'Static reproductions: each specimen shows one state as it renders. Signup shares its header, labels and error text with login, but not its buttons or disabled styles.',
    specimens: [
      { name: 'Signup · empty', source: signup, element: <SignupFormSpecimen /> },
      {
        name: 'Signup · field errors',
        source: signup,
        element: <SignupFormSpecimen errors={SIGNUP_ERRORS} />,
      },
    ],
  },
  {
    id: 'forms-login',
    title: 'Forms · Login',
    specimens: [
      { name: 'Login · choose a method', source: login, element: <LoginFormSpecimen step="choose" /> },
      { name: 'Login · password', source: login, element: <LoginFormSpecimen step="password" /> },
      { name: 'Login · passcode', source: login, element: <LoginFormSpecimen step="passcode" /> },
      {
        name: 'Login · password error',
        source: login,
        element: <LoginFormSpecimen step="password" passwordError={LOGIN_PASSWORD_ERROR} />,
      },
    ],
  },
  {
    id: 'forms-review',
    title: 'Forms · Review',
    note: 'Shares its fields, comments box and buttons with the save place form.',
    specimens: [
      { name: 'Review · new', source: review, element: <ReviewFormSpecimen /> },
      { name: 'Review · edit', source: review, element: <ReviewFormSpecimen mode="edit" /> },
      {
        name: 'Review · field errors',
        source: review,
        element: <ReviewFormSpecimen errors={REVIEW_ERRORS} />,
      },
      {
        name: 'Review · couldn’t save',
        source: review,
        element: <ReviewFormSpecimen mode="edit" failed />,
      },
    ],
  },
  {
    id: 'forms-save-place',
    title: 'Forms · Save place',
    note: 'The review form without the rating or photo.',
    specimens: [
      { name: 'Save · new', source: save, element: <SavePlaceFormSpecimen /> },
      { name: 'Save · edit', source: save, element: <SavePlaceFormSpecimen mode="edit" /> },
      {
        name: 'Save · field errors',
        source: save,
        element: <SavePlaceFormSpecimen errors={SAVE_ERRORS} />,
      },
      {
        name: 'Save · couldn’t save',
        source: save,
        element: <SavePlaceFormSpecimen mode="edit" failed />,
      },
    ],
  },
  {
    id: 'forms-manual-place',
    title: 'Forms · Manual place',
    note: 'A tinted card with its own smaller heading.',
    specimens: [
      { name: 'Manual place · empty', source: manual, element: <ManualPlaceFormSpecimen /> },
      {
        name: 'Manual place · name error',
        source: manual,
        element: <ManualPlaceFormSpecimen nameError={MANUAL_PLACE_NAME_ERROR} />,
      },
    ],
  },
]
