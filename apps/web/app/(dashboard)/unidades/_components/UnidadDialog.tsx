"use client"

import { useState } from "react"
import { PlusIcon } from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@workspace/ui/components/dialog"
import { UnidadForm } from "./UnidadForm"

export function UnidadDialog() {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <PlusIcon />
          Nueva unidad
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Crear unidad</DialogTitle>
          <DialogDescription></DialogDescription>
        </DialogHeader>

        <UnidadForm onClose={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
