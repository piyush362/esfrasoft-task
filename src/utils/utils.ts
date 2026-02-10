export const getErrorMessage = (error: any) => {
    const message = error?.response?.data?.message || error?.message || error?.toString() || 'Something went wrong!';
    return message
}