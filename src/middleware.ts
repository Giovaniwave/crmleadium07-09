
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  // Permite acesso público ao endpoint da API para webhooks
  if (request.nextUrl.pathname.startsWith('/api/leads')) {
    return NextResponse.next();
  }

  // Lógica de autenticação para outras rotas pode ser adicionada aqui no futuro.
  // Por enquanto, as outras rotas seguem o comportamento padrão.
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
