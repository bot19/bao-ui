import { describe, expect, it } from 'vitest'
import { FORM_SECTIONS } from './sections'

describe('form sections', () => {
  it('holds two to four specimens in every section', () => {
    for (const { id, specimens } of FORM_SECTIONS) {
      expect(specimens.length, id).toBeGreaterThanOrEqual(2)
      expect(specimens.length, id).toBeLessThanOrEqual(4)
    }
  })

  it('has one section per form, in page order, with unique ids', () => {
    expect(FORM_SECTIONS.map((s) => s.title)).toEqual([
      'Forms · Signup',
      'Forms · Login',
      'Forms · Review',
      'Forms · Save place',
      'Forms · Manual place',
    ])
    const ids = FORM_SECTIONS.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('keeps every form specimen from 1.0.6 and 1.0.7, in order', () => {
    expect(FORM_SECTIONS.flatMap((s) => s.specimens.map((x) => x.name))).toEqual([
      'Signup · empty',
      'Signup · field errors',
      'Login · choose a method',
      'Login · password',
      'Login · passcode',
      'Login · password error',
      'Review · new',
      'Review · edit',
      'Review · field errors',
      'Review · couldn’t save',
      'Save · new',
      'Save · edit',
      'Save · field errors',
      'Save · couldn’t save',
      'Manual place · empty',
      'Manual place · name error',
    ])
  })
})
