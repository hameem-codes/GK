import { clients } from '../data/clients'
import { ClientLogo } from './ClientLogo'

export function ClientLogoGrid() {
  return (
    <div className="client-logo-grid" aria-label="G-KAY client relationships">
      {clients.map((client) => (
        <ClientLogo client={client} key={client.id} />
      ))}
    </div>
  )
}
