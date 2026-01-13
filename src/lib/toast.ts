import { toast } from 'sonner'

// Success notifications
export const showSuccess = (message: string, description?: string) => {
  toast.success(message, { description })
}

// Error notifications
export const showError = (message: string, description?: string) => {
  toast.error(message, { description })
}

// Info notifications
export const showInfo = (message: string, description?: string) => {
  toast.info(message, { description })
}

// Warning notifications
export const showWarning = (message: string, description?: string) => {
  toast.warning(message, { description })
}

// Loading toast with promise
export const showPromise = <T,>(
  promise: Promise<T>,
  messages: {
    loading: string
    success: string
    error: string
  }
) => {
  return toast.promise(promise, messages)
}

// Booking specific toasts
export const bookingToasts = {
  created: () => showSuccess('Booking Confirmed!', 'Your court has been reserved successfully.'),
  cancelled: () => showSuccess('Booking Cancelled', 'Your booking has been cancelled.'),
  error: () => showError('Booking Failed', 'Unable to complete your booking. Please try again.'),
  conflict: () => showError('Time Slot Unavailable', 'This time slot is no longer available.'),
}

// Queue specific toasts
export const queueToasts = {
  joined: (position: number) => showSuccess('Joined Queue', `You are now #${position} in line.`),
  left: () => showInfo('Left Queue', 'You have been removed from the queue.'),
  called: () => showSuccess('Your Turn!', 'Please proceed to the front desk.'),
  courtAssigned: (court: string) => showSuccess('Court Assigned', `Please proceed to ${court}.`),
}

// Match specific toasts
export const matchToasts = {
  scoreUpdated: () => showSuccess('Score Updated'),
  matchEnded: (winner: string) => showSuccess('Match Complete', `${winner} wins!`),
  error: () => showError('Update Failed', 'Unable to update score. Please try again.'),
}

// Event specific toasts
export const eventToasts = {
  registered: () => showSuccess('Registration Complete!', 'You have been registered for this event.'),
  waitlisted: () => showInfo('Added to Waitlist', 'You will be notified if a spot opens up.'),
  cancelled: () => showSuccess('Registration Cancelled', 'Your registration has been cancelled.'),
  paymentFailed: () => showError('Payment Failed', 'Unable to process payment. Please try again.'),
}

// Membership specific toasts
export const membershipToasts = {
  upgraded: (tier: string) => showSuccess('Membership Upgraded!', `You are now a ${tier} member.`),
  renewed: () => showSuccess('Membership Renewed', 'Your membership has been renewed.'),
  cancelled: () => showInfo('Membership Cancelled', 'Your membership will expire at the end of the billing period.'),
}

// Auth specific toasts
export const authToasts = {
  loginSuccess: () => showSuccess('Welcome Back!', 'You have successfully logged in.'),
  logoutSuccess: () => showInfo('Logged Out', 'You have been logged out.'),
  registerSuccess: () => showSuccess('Account Created!', 'Please check your email to verify your account.'),
  passwordReset: () => showSuccess('Password Reset', 'Check your email for reset instructions.'),
  error: (message?: string) => showError('Authentication Error', message || 'Please try again.'),
}

// Generic action toasts
export const actionToasts = {
  saved: () => showSuccess('Saved', 'Your changes have been saved.'),
  deleted: () => showSuccess('Deleted', 'Item has been removed.'),
  copied: () => showSuccess('Copied', 'Copied to clipboard.'),
  shared: () => showSuccess('Shared', 'Link has been shared.'),
  error: (message?: string) => showError('Action Failed', message || 'Please try again.'),
}
