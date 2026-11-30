import LegalPage from './LegalPage'
import { termsOfService } from '@/content/legal'

export default function ToS() {
  return <LegalPage doc={termsOfService} />
}
