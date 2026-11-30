interface ProfileCardProps {
  nama: string
  umur: number
  alamat: string
}

export function ProfileCard({ nama, umur, alamat }: ProfileCardProps) {
  return (
    <div className="mt-4 max-w-sm rounded-lg border border-gray-200 p-4 shadow-sm">
      <h2 className="text-lg font-semibold">{nama}</h2>
      <p className="text-sm text-gray-600">Umur: {umur} tahun</p>
      <p className="text-sm text-gray-600">Alamat: {alamat}</p>
    </div>
  )
}

type ContactCardProps = {
  noHp: string
  email: string
  pekerjaan: string
}

export function ContactCard({ noHp, email, pekerjaan }: ContactCardProps) {
  return (
    <div className="mt-4 max-w-sm rounded-lg border border-gray-200 p-4 shadow-sm">
      <p className="text-sm text-gray-600">No. HP: {noHp}</p>
      <p className="text-sm text-gray-600">Email: {email}</p>
      <p className="text-sm text-gray-600">Pekerjaan: {pekerjaan}</p>
    </div>
  )
}

type SocialCardProps = {
  instagram: string
  github: string
}

export function SocialCard(props: SocialCardProps) {
  const { instagram, github } = props

  return (
    <div className="mt-4 max-w-sm rounded-lg border border-gray-200 p-4 shadow-sm">
      <p className="text-sm text-gray-600">Instagram: {instagram}</p>
      <p className="text-sm text-gray-600">GitHub: {github}</p>
    </div>
  )
}

type StatusCardProps = {
  role: string
  gender: 'pria' | 'wanita'
}

export const StatusCard = (props: StatusCardProps) => {
  return (
    <div
      className={`mt-4 max-w-sm rounded-lg border p-4 shadow-sm ${
        props.gender === 'wanita'
          ? 'border-purple-300 bg-purple-100 text-purple-800'
          : 'border-gray-300 bg-gray-100 text-gray-800'
      }`}
    >
      <p className="text-sm font-medium">Role: {props.role}</p>
      <p className="text-sm">Gender: {props.gender}</p>
    </div>
  )
}
