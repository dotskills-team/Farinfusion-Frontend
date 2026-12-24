"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { LogOut, User, User2 } from "lucide-react"
import { useGetMeQuery } from "@/redux/features/user/user.api"
import { ProfileAvatar } from "./ProfileAvatar"
import React from "react";
import { IUser } from "@/types";
import UserDetailsModal from "@/components/dashboard/user/UserDetailsModal";
import { useUser } from "@/context/UserContext"
import { useMenuHover } from "./useMenuHover"

export function ProfileDropdown() {
  const [selectedUser, setSelectedUser] = React.useState<IUser | null>(null);
  const [openViewModal, setOpenViewModal] = React.useState(false);
  const { logout } = useUser();
  const { moveTo, hide, highlight } = useMenuHover();

  const { data } = useGetMeQuery(undefined)

  const router = useRouter()

  const handleLogout = async () => {
    await logout();
    toast.success("Logout successful")
    router.push("/")

  }

  // console.log("user data in dropdown ", data)

  return (
    <DropdownMenu onOpenChange={hide}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="flex h-10 w-10 items-center justify-center rounded-full border-0 p-0 ring-2 ring-amber-500 ring-offset-2 transition-shadow hover:shadow-md"
        >
          <ProfileAvatar />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="relative w-60 rounded-xl p-1.5 shadow-xl"
        align="end"
        onPointerLeave={hide}
      >
        <div
          {...highlight}
          className={`${highlight.className} inset-x-1.5 top-0 h-8 rounded-md bg-accent`}
        />
        <DropdownMenuLabel className="mb-1 rounded-lg bg-linear-to-br from-gray-800 to-gray-900 px-3 py-2.5">
          <p className="truncate text-sm font-semibold text-white">
            {data?.data?.name ?? "My Account"}
          </p>
          <p className="truncate text-xs font-normal text-amber-300">
            {data?.data?.email}
          </p>
        </DropdownMenuLabel>
        <DropdownMenuGroup>
          {/*<DropdownMenuItem asChild>*/}
          {/*  <Link href={`${((data?.data?.role === "ADMIN") || ( data?.data?.role === "MANAGER") || ( data?.data?.role === "MODERATOR")) ? "/staff/dashboard/profile" : "/customer/dashboard/my-orders"}`}>*/}
          {/*  /!* <Link href={`/staff/dashboard/profile`}> *!/*/}
          {/*    <User2 />*/}
          {/*    Profile*/}
          {/*    <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>*/}
          {/*  </Link>*/}
          {/*</DropdownMenuItem>*/}
          <DropdownMenuItem
            data-nav="profile"
            className="h-8 focus:bg-transparent"
            // Focus follows both the mouse and the arrow keys here.
            onFocus={(event) => moveTo(event.currentTarget)}
            onClick={() => {
              const role = data?.data?.role;

              if (role === "ADMIN" || role === "MANAGER" || role === "MODERATOR") {
                setSelectedUser(data?.data || null);
                setOpenViewModal(true);
              } else {
                setSelectedUser(data?.data || null);
                setOpenViewModal(true);
              }
            }}
          >
            <User2 />
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem disabled className="h-8">
          <User />
          {data?.data?.role}
        </DropdownMenuItem>

        <DropdownMenuItem
          data-nav="logout"
          className="h-8 focus:bg-transparent"
          onFocus={(event) => moveTo(event.currentTarget)}
          onClick={handleLogout}
        >
          <LogOut />
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>

      {selectedUser && (
        <UserDetailsModal
          open={openViewModal}
          onOpenChange={setOpenViewModal}
          user={selectedUser}
        />
      )}
    </DropdownMenu>
  )
}