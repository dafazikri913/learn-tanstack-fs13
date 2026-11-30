import { createFileRoute } from '@tanstack/react-router'
import { NameCard } from '#/components/name-card'
import {
  ContactCard,
  ProfileCard,
  SocialCard,
  StatusCard,
} from '#/components/profile-card'

export const Route = createFileRoute('/')({ component: Home })

const profiles = [
  { id: 1, nama: 'Budi', umur: 25, alamat: 'Jakarta' },
  { id: 2, nama: 'Siti', umur: 23, alamat: 'Bandung' },
  { id: 3, nama: 'Andi', umur: 28, alamat: 'Surabaya' },
]

function Home() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      <p className="mt-4 text-lg">
        Edit <code>src/routes/index.tsx</code> to get started.
      </p>
      <NameCard />
      {profiles.map((item) => (
        <ProfileCard
          key={item.id}
          nama={item.nama}
          umur={item.umur}
          alamat={item.alamat}
        />
      ))}
      <ContactCard
        noHp="081234567890"
        email="budi@example.com"
        pekerjaan="Developer"
      />
      <SocialCard instagram="@budi.dev" github="github.com/budi" />
      <StatusCard role="Frontend" gender="pria" />
      <StatusCard role="UI/UX" gender="wanita" />
    </div>
  )
}
