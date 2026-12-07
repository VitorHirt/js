import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const authToken = request.cookies.get('auth_token')?.value;
  const userRole = request.cookies.get('user_role')?.value; // Ex: 'ADMIN' ou 'CLIENT'

  // 1. Se o usuário acessar a raiz do site ("/")
  if (pathname === '/') {
    const url = request.nextUrl.clone();

    // Se estiver logado E for ADMIN, redireciona para o painel admin
    if (authToken && userRole === 'ADMIN') {
      url.pathname = '/admin';
      return NextResponse.redirect(url);
    }

    // Caso contrário (não logado ou cliente comum), abre sempre no /client
    url.pathname = '/client';
    return NextResponse.redirect(url);
  }

  // 2. Proteção rigorosa para as rotas do grupo /admin
  if (pathname.startsWith('/admin')) {
    if (!authToken || userRole !== 'ADMIN') {
      const url = request.nextUrl.clone();
      url.pathname = '/login'; // Ou redireciona para /client se preferir
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

// Configura o matcher para interceptar a raiz, as rotas de admin e as de client
export const config = {
  matcher: ['/', '/admin/:path*', '/client/:path*'],
};