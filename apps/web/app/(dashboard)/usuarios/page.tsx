"use client"

import { UsuarioDialog } from "./_components/UsuarioDialog"

export default function UsuariosPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Usuarios</h1>
          <p className="text-sm text-muted-foreground">
            Gestiona los usuarios del sistema.
          </p>
        </div>
        <UsuarioDialog />
      </div>

      {/* TODO: tabla de usuarios */}
    </div>
  )
}
