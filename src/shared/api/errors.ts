export class ApiError extends Error {
    status: number | null

    constructor(message: string, status: number | null) {
        super(message)
        this.status = status
    }
}

export function networkError(): ApiError {
    return new ApiError('The server cannot be reached. Check that the backend is running.', null)
}

export async function toApiError(response: Response): Promise<ApiError> {
    let body: unknown = null
    try {
        body = await response.json()
    } catch {}

    const message = (body as { error?: unknown } | null)?.error
    if (typeof message === 'string' && message !== '') {
        return new ApiError(message, response.status)
    }
    return new ApiError(
        `The server could not process the request (HTTP ${response.status}).`,
        response.status,
    )
}