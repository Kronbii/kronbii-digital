import { Go } from '../go'
import { sign } from './copy'

export const AT = '/images/vneo/signs'

export function Ways() {
  return (
    <p className="vn-sg-ways">
      <Go kind="main" href={sign.more.href}>
        {sign.more.label}
      </Go>
      <Go kind="side" way={null} href={sign.demo.href}>
        {sign.demo.label}
      </Go>
    </p>
  )
}
