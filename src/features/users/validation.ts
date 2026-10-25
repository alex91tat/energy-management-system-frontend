import type { FieldErrors } from '../../shared/api/types.ts'
import type { Role } from '../auth/types.ts'
import type { NewUser, User, UserProfile } from './types.ts'

export interface FormValues {
    username: string
    password: string
    role: string
    full_name: string
    email: string
    address: string
}

export type FormField = keyof FormValues

export const EMPTY_FORM: FormValues = {
    username: '',
    password: '',
    role: 'CLIENT',
    full_name: '',
    email: '',
    address: '',
}

export function validate(values: FormValues, mode: 'create' | 'edit'): FieldErrors {
    const errors: FieldErrors = {}

    if (mode === 'create') {
        if (values.username.trim() === '') errors.username = 'Username is required.'
        else if (values.username.trim().length > 50) errors.username = 'Must be at most 50 characters.'
        if (values.password === '') errors.password = 'Password is required.'
    }

    if (values.full_name.trim() === '') errors.full_name = 'Full name is required.'
    else if (values.full_name.trim().length > 100) errors.full_name = 'Must be at most 100 characters.'

    if (!values.email.includes('@')) errors.email = 'Enter a valid email address.'
    else if (values.email.trim().length > 120) errors.email = 'Must be at most 120 characters.'

    if (values.address.trim().length > 200) errors.address = 'Must be at most 200 characters.'

    return errors
}

export function toProfile(values: FormValues): UserProfile {
    const address = values.address.trim()
    return {
        full_name: values.full_name.trim(),
        email: values.email.trim(),
        address: address === '' ? null : address,
    }
}

export function toNewUser(values: FormValues): NewUser {
    return {
        ...toProfile(values),
        username: values.username.trim(),
        password: values.password,
        role: values.role as Role,
    }
}

export function toFormValues(user: User): FormValues {
    return {
        username: user.username,
        password: '',
        role: user.role,
        full_name: user.full_name,
        email: user.email,
        address: user.address ?? '',
    }
}