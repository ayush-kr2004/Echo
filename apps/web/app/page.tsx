"use client"

import {
  useMutation,
  useQuery,
  Authenticated,
  Unauthenticated,
} from "convex/react"
import { api } from "@workspace/backend/_generated/api"
import { Button } from "@workspace/ui/components/button"
import { SignInButton, UserButton } from "@clerk/nextjs"

export default function Page() {
  const users = useQuery(api.users.getMany)
  const addUsers = useMutation(api.users.add)
  return (
    <>
      <Authenticated>
        <div>
          <Button onClick={() => addUsers()}>Add</Button>
          <p>apps/web</p>
          {JSON.stringify(users)}
          <UserButton />
        </div>

        
      </Authenticated>
      <Unauthenticated>
        <p>must be signed in !</p>
        <SignInButton>sign in </SignInButton>
      </Unauthenticated>
    </>
  )
}
