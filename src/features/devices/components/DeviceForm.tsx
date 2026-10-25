import { Box, Button, CircularProgress, MenuItem, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router'
import type { FieldErrors } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import type { User } from '../../users/types.ts'
import { EMPTY_FORM, UNASSIGNED, validate } from '../validation.ts'
import type { FormField, FormValues } from '../validation.ts'

interface DeviceFormProps {
    clients: User[]
    initialValues?: FormValues
    submitLabel: string
    onSubmit: (values: FormValues) => Promise<void>
}

const LABELS: Record<FormField, string> = {
    name: 'Name',
    max_consumption: 'Maximum consumption',
    description: 'Description',
    location: 'Location',
    user_id: 'Owner',
}

export default function DeviceForm({ clients, initialValues = EMPTY_FORM, submitLabel, onSubmit }: DeviceFormProps) {
    const [values, setValues] = useState<FormValues>(initialValues)
    const [errors, setErrors] = useState<FieldErrors>({})
    const [formError, setFormError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    function fieldProps(field: FormField) {
        return {
            id: field,
            label: LABELS[field],
            value: values[field],
            onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                setValues({ ...values, [field]: event.target.value }),
            error: errors[field] !== undefined,
            helperText: errors[field],
        }
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setFormError(null)

        const found = validate(values)
        setErrors(found)
        if (Object.keys(found).length > 0) return

        setSubmitting(true)
        try {
            await onSubmit(values)
        } catch (error) {
            setFormError(error instanceof Error ? error.message : 'An unexpected error occurred.')
            setSubmitting(false)
        }
    }

    return (
        <Box component="form" onSubmit={handleSubmit} noValidate>
            <Stack spacing={2.5}>
                <TextField {...fieldProps('name')} />
                <TextField {...fieldProps('max_consumption')} type="number" />
                <TextField
                    {...fieldProps('description')}
                    multiline
                    minRows={2}
                    helperText={errors.description ?? 'Optional.'}
                />
                <TextField {...fieldProps('location')} helperText={errors.location ?? 'Optional.'} />
                <TextField {...fieldProps('user_id')} select helperText="Only clients can own devices.">
                    <MenuItem value={UNASSIGNED}>Unassigned</MenuItem>
                    {clients.map((client) => (
                        <MenuItem key={client.id} value={String(client.id)}>
                            {client.username} ({client.full_name})
                        </MenuItem>
                    ))}
                </TextField>
                {formError && <ErrorMessage>{formError}</ErrorMessage>}
                <Stack direction="row" spacing={1.5}>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={submitting}
                        startIcon={submitting ? <CircularProgress size={16} color="inherit" /> : undefined}
                    >
                        {submitting ? 'Saving…' : submitLabel}
                    </Button>
                    <Button component={Link} to="/admin/devices">
                        Cancel
                    </Button>
                </Stack>
            </Stack>
        </Box>
    )
}