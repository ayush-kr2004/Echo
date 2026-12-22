"use client"

import { useMutation, useQuery } from "convex/react"
import { Button } from "@workspace/ui/components/button"
import { api } from "@workspace/backend/_generated/api"

export default function Page() {
  const users = useQuery(api.users.getMany)
  const addUsers = useMutation(api.users.add)
  return (
    <div className="flex min-h-svh p-6">
      <Button onClick={()=>{addUsers}}>Add</Button>
      <div>
        <p>apps/widget</p>
      </div>
      <div>{JSON.stringify(users)}</div>
    </div>
  )
}
