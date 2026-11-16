import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import {
  MANUAL_PLACE_NAME_ERROR,
  ManualPlaceFormSpecimen,
  REVIEW_ERRORS,
  REVIEW_SAVE_FAILED,
  ReviewFormSpecimen,
  SAVE_ERRORS,
  SAVE_PLACE_FAILED,
  SavePlaceFormSpecimen,
} from './ReviewForms'

const alerts = (html: string) => html.match(/role="alert"/g)?.length ?? 0

describe('review specimen', () => {
  it('draws a new review with the photo notice and Back', () => {
    const html = renderToStaticMarkup(<ReviewFormSpecimen />)
    expect(html).toContain('How was this visit?')
    expect(html).toContain('Save review')
    expect(html).toContain('>Back<')
    expect(html).toContain('type="file"')
    expect(alerts(html)).toBe(0)
  })

  it('draws edit mode with the existing photo and Cancel', () => {
    const html = renderToStaticMarkup(<ReviewFormSpecimen mode="edit" />)
    expect(html).toContain('Edit your review')
    expect(html).toContain('Save changes')
    expect(html).toContain('>Cancel<')
    expect(html).toContain('Remove photo')
    expect(html).not.toContain('type="file"')
  })

  it('shows every field error', () => {
    const html = renderToStaticMarkup(<ReviewFormSpecimen errors={REVIEW_ERRORS} />)
    for (const message of Object.values(REVIEW_ERRORS)) {
      expect(html).toContain(message)
    }
    expect(alerts(html)).toBe(Object.keys(REVIEW_ERRORS).length)
  })

  it('shows the failed-save box with Discard draft', () => {
    const html = renderToStaticMarkup(<ReviewFormSpecimen mode="edit" failed />)
    expect(html).toContain(REVIEW_SAVE_FAILED)
    expect(html).toContain('Discard draft')
  })
})

describe('save place specimen', () => {
  it('draws new and edit headings and buttons', () => {
    const created = renderToStaticMarkup(<SavePlaceFormSpecimen />)
    expect(created).toContain('Save this place')
    expect(created).toContain('>Back<')
    const edited = renderToStaticMarkup(<SavePlaceFormSpecimen mode="edit" />)
    expect(edited).toContain('Edit save')
    expect(edited).toContain('Save changes')
  })

  it('has no rating or photo field', () => {
    const html = renderToStaticMarkup(<SavePlaceFormSpecimen />)
    expect(html).not.toContain('type="file"')
    expect(html).not.toContain('Pick a rating.')
  })

  it('shows every field error and the failed-save box', () => {
    const html = renderToStaticMarkup(<SavePlaceFormSpecimen errors={SAVE_ERRORS} />)
    for (const message of Object.values(SAVE_ERRORS)) {
      expect(html).toContain(message)
    }
    expect(alerts(html)).toBe(Object.keys(SAVE_ERRORS).length)
    expect(renderToStaticMarkup(<SavePlaceFormSpecimen failed />)).toContain(SAVE_PLACE_FAILED)
  })
})

describe('manual place specimen', () => {
  it('draws empty with no error', () => {
    const html = renderToStaticMarkup(<ManualPlaceFormSpecimen />)
    expect(html).toContain('Add a place')
    expect(html).toContain('Street address…')
    expect(alerts(html)).toBe(0)
  })

  it('shows the name error', () => {
    const html = renderToStaticMarkup(
      <ManualPlaceFormSpecimen nameError={MANUAL_PLACE_NAME_ERROR} />,
    )
    expect(html).toContain(MANUAL_PLACE_NAME_ERROR)
    expect(alerts(html)).toBe(1)
  })
})
