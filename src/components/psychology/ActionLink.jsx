import ActionLink from '../content/ActionLink.jsx'
import Icon from './Icon.jsx'

export default function PsychologyActionLink(props) {
  const { href, messageKey } = props
  const name = messageKey || href?.startsWith('http') ? 'external' : href?.startsWith('#') ? 'down' : 'arrow'
  return <ActionLink {...props} icon={<Icon name={name} size={17} />} />
}
