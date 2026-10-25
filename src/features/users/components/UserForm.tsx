import { Box, Button, CircularProgress, MenuItem, Stack, TextField } from '@mui/material'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { Link } from 'react-router'
import type { FieldErrors } from '../../../shared/api/types.ts'
import ErrorMessage from '../../../shared/ui/ErrorMessage.tsx'
import { EMPTY_FORM, validate } from '../validation.ts'
import type { FormField, FormValues } from '../validation.ts'

interface UserFormProps {
    mode: 'create' | 'edit'
    initialValues?: FormValues
    submitLabel: string
    onSubmit: (values: FormValues) => Promise<void>
}

const LABELS: Record<FormField, string> = {
    username: 'Username',
    password: 'Password',
    role: 'Role',
    full_name: 'Full name',
    email: 'Email',
    address: 'Address',
}

export default function UserForm({ mode, initialValues = EMPTY_FORM, submitLabel, onSubmit }: UserFormProps) {
    const [values, setValues] = useState<FormValues>(initialValues)
    const [errors, setErrors] = useState<FieldErrors>({})
    const [formError, setFormError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)
    const editing = mode === 'edit'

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

        const found = validate(values, mode)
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
                <TextField
                    {...fieldProps('username')}
                    disabled={editing}
                    helperText={editing ? 'The username cannot be changed.' : errors.username}
                />
                {!editing && <TextField {...fieldProps('password')} type="password" autoComplete="new-password" />}
                <TextField
                    {...fieldProps('role')}
                    select
                    disabled={editing}
                    helperText={editing ? 'The role cannot be changed.' : undefined}
                >
                    <MenuItem value="CLIENT">Client</MenuItem>
                    <MenuItem value="ADMIN">Admin</MenuItem>
                </TextField>
                <TextField {...fieldProps('full_name')} />
                <TextField {...fieldProps('email')} type="email" />
                <TextField {...fieldProps('address')} helperText={errors.address ?? 'Optional.'} />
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
                    <Button component={Link} to="/admin/users">
                        Cancel
                    </Button>
                </Stack>
            </Stack>
        </Box>
    )
}