type Props = {}

export default function SignOutButton({}: Props) {
  return (
    <form action="/api/auth/signout" method="post">
    <button type="submit">
    Sign Out
    </button>
    </form>
  )
}