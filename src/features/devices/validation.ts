import type { FieldErrors } from '../../shared/api/types.ts'
import type { Device, DeviceInput } from './types.ts'

export const UNASSIGNED = 'none'

export interface FormValues {
    name: string
    max_consumption: string
    description: string
    location: string
    user_id: string
}

export type FormField = keyof FormValues

export const EMPTY_FORM: FormValues = {
    name: '',
    max_consumption: '',
    description: '',
    location: '',
    user_id: UNASSIGNED,
}

export function validate(values: FormValues): FieldErrors {
    const errors: FieldErrors = {}

    if (values.name.trim() === '') errors.name = 'Name is required.'
    else if (values.name.trim().length > 100) errors.name = 'Must be at most 100 characters.'

    const consumption = Number(values.max_consumption)
    if (values.max_consumption.trim() === '' || !Number.isFinite(consumption) || consumption <= 0) {
        errors.max_consumption = 'Must be a positive number.'
    }

    if (values.description.trim().length > 255) errors.description = 'Must be at most 255 characters.'
    if (values.location.trim().length > 200) errors.location = 'Must be at most 200 characters.'

    return errors
}

function optional(value: string): string | null {
    const trimmed = value.trim()
    return trimmed === '' ? null : trimmed
}

export function toDeviceInput(values: FormValues): DeviceInput {
    return {
        name: values.name.trim(),
        max_consumption: Number(values.max_consumption),
        description: optional(values.description),
        location: optional(values.location),
        user_id: values.user_id === UNASSIGNED ? null : Number(values.user_id),
    }
}

export function toFormValues(device: Device): FormValues {
    return {
        name: device.name,
        max_consumption: String(device.max_consumption),
        description: device.description ?? '',
        location: device.location ?? '',
        user_id: device.user_id === null ? UNASSIGNED : String(device.user_id),
    }
}