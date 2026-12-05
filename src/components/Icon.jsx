import { getIcon } from '../lib/icons'

export default function Icon({ name, size = 18, strokeWidth = 2, ...props }) {
  const Component = getIcon(name)
  return <Component size={size} strokeWidth={strokeWidth} aria-hidden="true" {...props} />
}
