"use client"

import { UnidadDialog } from "./_components/UnidadDialog"

export default function UsuariosPage() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-semibold">Unidades</h1>
          <p className="text-sm text-muted-foreground">
            Gestiona las unidades.
          </p>
        </div>
        <UnidadDialog />
      </div>

      {/* TODO: tabla de usuarios */}
    </div>
  )
}
