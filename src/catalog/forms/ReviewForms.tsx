/**
 * Static reproductions of the Food Friends review, save-place and manual
 * place forms, for side-by-side comparison in the catalog. Markup and class
 * strings are copied from the source files named on each specimen; values,
 * errors and mode are fixed per specimen instead of coming from
 * react-hook-form, zod, drafts or Google Places.
 */
import { useId, type ReactNode } from 'react'
import { PlaceStatusField } from '@/components/review/PlaceStatusField'
import { PriceInput } from '@/components/review/PriceInput'
import { StarRatingInput } from '@/components/review/StarRatingInput'
import { Combobox } from '@/components/ui/Combobox'
import { InfoBox } from '@/components/ui/InfoBox'
import { RemovablePill } from '@/components/ui/RemovablePill'
import { formatCategoryLabel } from '@/lib/category'
import type { PlaceStatus } from '@/lib/placeStatus'

const noop = () => {}

// ---------------------------------------------------------------- shared

const LABEL_CLASS = 'block text-sm font-medium text-neutral-800'
const ERROR_CLASS = 'mt-1 text-sm text-red-700'

/** ReviewForm.tsx / SavePlaceForm.tsx comments textarea. */
const COMMENTS_CLASS =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-ink shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/40'

/** ReviewForm.tsx / SavePlaceForm.tsx submit, beside a cancel button. */
const SUBMIT_SPLIT_CLASS =
  'inline-flex min-w-0 flex-[2] items-center justify-center gap-2 rounded-md bg-ink px-3 py-2.5 text-sm font-medium text-white transition enabled:hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60'

/** ReviewForm.tsx / SavePlaceForm.tsx Back or Cancel. */
const CANCEL_CLASS =
  'inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center rounded-md border border-neutral-200 px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-50 disabled:cursor-not-allowed disabled:opacity-60'

/** ReviewForm.tsx / SavePlaceForm.tsx "Discard draft" inside the failed-save box. */
const DISCARD_DRAFT_CLASS =
  'cursor-pointer text-sm font-medium text-red-900 underline underline-offset-2 hover:text-red-700'

/** ReviewForm.tsx photo file input. */
const PHOTO_INPUT_CLASS =
  'mt-1.5 block w-full text-base text-neutral-700 file:mr-3 file:rounded-md file:border-0 file:bg-neutral-100 file:px-3 file:py-2 file:text-sm file:font-medium file:text-neutral-800 hover:file:bg-neutral-200'

/** ReviewForm.tsx "Remove photo" beside an existing photo. */
const REMOVE_PHOTO_CLASS =
  'cursor-pointer text-sm font-medium text-neutral-700 hover:text-ink'

/** ManualPlaceForm.tsx place name input. */
const MANUAL_NAME_CLASS =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-ink shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/40 disabled:opacity-60'

/** PlaceAutocomplete.tsx input, drawn here as a plain field with no dropdown. */
const PLACE_AUTOCOMPLETE_CLASS =
  'mt-1.5 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2 text-base text-ink shadow-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-400/40 disabled:opacity-60'

/** ManualPlaceForm.tsx Back link. */
const MANUAL_BACK_CLASS =
  'cursor-pointer text-sm font-medium text-neutral-700 hover:text-ink disabled:opacity-60'

const SAMPLE_PLACE = 'Little Dumpling House'
const SAMPLE_CATEGORIES = ['dumplings', 'noodles']
const SAMPLE_COMMENTS = 'Pork and chive dumplings were the pick. Get there before 7.'
const SAMPLE_PHOTO =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="#d6d3d1"/><circle cx="40" cy="32" r="11" fill="#fafaf9"/><rect x="17" y="51" width="46" height="11" rx="3" fill="#fafaf9"/></svg>`,
  )

function FormHeading({ title, placeName }: { title: string; placeName: string }) {
  return (
    <div>
      <h2 className="font-display text-xl text-ink">{title}</h2>
      <p className="mt-1 text-sm text-neutral-600">{placeName}</p>
    </div>
  )
}

/**
 * CategoryField.tsx as it renders on wider screens: selected pills, then the
 * shared Combobox. (Under 640px the source swaps to a select plus an add field.)
 */
function CategoryFieldSpecimen({
  categories,
  error,
}: {
  categories: string[]
  error?: string
}) {
  const labelId = useId()
  return (
    <div>
      <p id={labelId} className={LABEL_CLASS}>
        Categories
      </p>
      {categories.length > 0 ? (
        <div className="mt-1.5 flex flex-wrap gap-1.5" aria-labelledby={labelId}>
          {categories.map((tag) => (
            <RemovablePill
              key={tag}
              removeLabel={`Remove ${formatCategoryLabel(tag)}`}
              onRemove={noop}
            >
              {formatCategoryLabel(tag)}
            </RemovablePill>
          ))}
        </div>
      ) : null}
      <Combobox
        className="mt-1.5"
        id={`${labelId}-input`}
        value=""
        onChange={noop}
        onSubmit={noop}
        options={[]}
        debounceMs={0}
        error={error}
        placeholder="Search or add a category…"
        emptyMessage="No matching categories"
        hint="Search existing categories, or type a new one and press Enter."
      />
    </div>
  )
}

function CommentsField({
  id,
  value,
  error,
}: {
  id: string
  value: string
  error?: string
}) {
  const errorId = `${id}-error`
  return (
    <div>
      <label htmlFor={id} className={LABEL_CLASS}>
        Comments <span className="font-normal text-neutral-500">(optional)</span>
      </label>
      <textarea
        id={id}
        rows={3}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={COMMENTS_CLASS}
        defaultValue={value}
      />
      {error ? (
        <p id={errorId} className={ERROR_CLASS} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

function FailedSaveBox({ message }: { message: string }) {
  return (
    <InfoBox variant="error">
      <div className="space-y-2">
        <p>{message}</p>
        <button type="button" className={DISCARD_DRAFT_CLASS}>
          Discard draft
        </button>
      </div>
    </InfoBox>
  )
}

function FormButtons({ mode, createLabel }: { mode: FormMode; createLabel: string }) {
  return (
    <div className="flex gap-2">
      <button type="submit" className={SUBMIT_SPLIT_CLASS}>
        {mode === 'edit' ? 'Save changes' : createLabel}
      </button>
      <button type="button" className={CANCEL_CLASS}>
        {mode === 'edit' ? 'Cancel' : 'Back'}
      </button>
    </div>
  )
}

function StaticForm({ children }: { children: ReactNode }) {
  return (
    <form className="space-y-5" noValidate onSubmit={(event) => event.preventDefault()}>
      {children}
    </form>
  )
}

export type FormMode = 'create' | 'edit'

// ---------------------------------------------------------------- review

type ReviewErrors = {
  rating?: string
  categories?: string
  price?: string
  comments?: string
}

/** The validation messages ReviewForm shows, from features/review/reviewSchema.ts. */
export const REVIEW_ERRORS: Required<ReviewErrors> = {
  rating: 'Pick a rating.',
  categories: 'Pick at least one category.',
  price: 'Pick a price.',
  comments: 'Keep comments under 2000 characters.',
}

/** ReviewForm.tsx after a submit fails. */
export const REVIEW_SAVE_FAILED = 'Couldn’t save. Your review is saved as a draft.'

type ReviewValues = {
  status: PlaceStatus
  rating?: number
  price?: number
  categories: string[]
  comments: string
  photoUrl?: string
}

const EDIT_REVIEW_VALUES: ReviewValues = {
  status: 'active',
  rating: 4,
  price: 2,
  categories: SAMPLE_CATEGORIES,
  comments: SAMPLE_COMMENTS,
  photoUrl: SAMPLE_PHOTO,
}

/**
 * components/review/ReviewForm.tsx. Create is drawn as the add panel shows
 * it (photo notice, Back); edit as the place and profile panels show it
 * (existing photo, Cancel).
 */
export function ReviewFormSpecimen({
  mode = 'create',
  errors = {},
  failed = false,
}: {
  mode?: FormMode
  errors?: ReviewErrors
  failed?: boolean
}) {
  const id = useId()
  const values: ReviewValues =
    mode === 'edit'
      ? EDIT_REVIEW_VALUES
      : { status: 'active', categories: errors.categories ? [] : SAMPLE_CATEGORIES, comments: '' }
  const photoId = `${id}-photo`

  return (
    <StaticForm>
      <FormHeading
        title={mode === 'edit' ? 'Edit your review' : 'How was this visit?'}
        placeName={SAMPLE_PLACE}
      />

      <PlaceStatusField value={values.status} onChange={noop} />

      {values.status === 'closed' ? null : (
        <StarRatingInput value={values.rating} onChange={noop} error={errors.rating} />
      )}

      <CategoryFieldSpecimen categories={values.categories} error={errors.categories} />

      <PriceInput value={values.price} onChange={noop} error={errors.price} />

      {mode === 'create' ? (
        <InfoBox variant="warning">
          If you add a photo, uploading it and saving your review may take a few
          seconds. Please be patient.
        </InfoBox>
      ) : null}

      <div>
        <label htmlFor={photoId} className={LABEL_CLASS}>
          Photo <span className="font-normal text-neutral-500">(optional)</span>
        </label>
        {values.photoUrl ? (
          <div className="mt-1.5 flex items-start gap-3">
            <img
              src={values.photoUrl}
              width={80}
              height={80}
              alt=""
              decoding="async"
              className="h-20 w-20 rounded-lg object-cover"
            />
            <button type="button" className={REMOVE_PHOTO_CLASS}>
              Remove photo
            </button>
          </div>
        ) : (
          <input id={photoId} type="file" accept="image/*" className={PHOTO_INPUT_CLASS} />
        )}
      </div>

      <CommentsField id={`${id}-comments`} value={values.comments} error={errors.comments} />

      {failed ? <FailedSaveBox message={REVIEW_SAVE_FAILED} /> : null}

      <FormButtons mode={mode} createLabel="Save review" />
    </StaticForm>
  )
}

// ---------------------------------------------------------------- save place

type SaveErrors = {
  categories?: string
  price?: string
  comments?: string
}

/** The validation messages SavePlaceForm shows (it shares the review schema's rules). */
export const SAVE_ERRORS: Required<SaveErrors> = {
  categories: REVIEW_ERRORS.categories,
  price: REVIEW_ERRORS.price,
  comments: REVIEW_ERRORS.comments,
}

/** SavePlaceForm.tsx after a submit fails. */
export const SAVE_PLACE_FAILED = 'Couldn’t save. Your save is saved as a draft.'

/** components/review/SavePlaceForm.tsx. */
export function SavePlaceFormSpecimen({
  mode = 'create',
  errors = {},
  failed = false,
}: {
  mode?: FormMode
  errors?: SaveErrors
  failed?: boolean
}) {
  const id = useId()
  const edit = mode === 'edit'
  const categories = errors.categories ? [] : SAMPLE_CATEGORIES

  return (
    <StaticForm>
      <FormHeading title={edit ? 'Edit save' : 'Save this place'} placeName={SAMPLE_PLACE} />

      <CategoryFieldSpecimen categories={categories} error={errors.categories} />

      <PriceInput value={edit ? 2 : undefined} onChange={noop} error={errors.price} />

      <CommentsField
        id={`${id}-save-comments`}
        value={edit ? SAMPLE_COMMENTS : ''}
        error={errors.comments}
      />

      {failed ? <FailedSaveBox message={SAVE_PLACE_FAILED} /> : null}

      <FormButtons mode={mode} createLabel="Save" />
    </StaticForm>
  )
}

// ---------------------------------------------------------------- manual place

/** ManualPlaceForm.tsx when an address is picked before a long enough name. */
export const MANUAL_PLACE_NAME_ERROR = 'Enter a place name first (at least 2 characters).'

/** components/review/ManualPlaceForm.tsx. */
export function ManualPlaceFormSpecimen({ nameError }: { nameError?: string }) {
  const nameId = useId()
  const addressId = useId()

  return (
    <div className="space-y-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg text-ink">Add a place</h2>
          <p className="mt-1 text-sm text-neutral-600">
            Name it, then pick the street address.
          </p>
        </div>
        <button type="button" className={MANUAL_BACK_CLASS}>
          Back
        </button>
      </div>

      <div>
        <label htmlFor={nameId} className={LABEL_CLASS}>
          Place name
        </label>
        <input
          id={nameId}
          type="text"
          autoComplete="off"
          defaultValue={nameError ? 'T' : ''}
          placeholder="Tony’s taco cart"
          className={MANUAL_NAME_CLASS}
        />
        {nameError ? (
          <p className={ERROR_CLASS} role="alert">
            {nameError}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={addressId} className={LABEL_CLASS}>
          Address
        </label>
        <input
          id={addressId}
          type="search"
          autoComplete="off"
          role="combobox"
          aria-expanded={false}
          aria-autocomplete="list"
          placeholder="Street address…"
          className={PLACE_AUTOCOMPLETE_CLASS}
        />
      </div>
    </div>
  )
}
