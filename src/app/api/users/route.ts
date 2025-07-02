import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

const translations = {
  'pt-BR': {
    users: {
      unauthorized: 'Não autorizado. Faça login como admin.',
      forbidden: 'Acesso restrito a administradores.',
      invalidToken: 'Token inválido ou expirado.',
      required: 'Todos os campos são obrigatórios.',
      emailExists: 'Já existe um usuário com este e-mail.',
      created: 'Usuário criado com sucesso!',
      updated: 'Usuário atualizado com sucesso!',
      deleted: 'Usuário deletado com sucesso!'
    }
  },
  'en-US': {
    users: {
      unauthorized: 'Unauthorized. Please login as admin.',
      forbidden: 'Access restricted to administrators.',
      invalidToken: 'Invalid or expired token.',
      required: 'All fields are required.',
      emailExists: 'A user with this email already exists.',
      created: 'User created successfully!',
      updated: 'User updated successfully!',
      deleted: 'User deleted successfully!'
    }
  }
} as const;

type Lang = keyof typeof translations;

function getLang(req: NextRequest) {
  return req.headers.get('accept-language')?.split(',')[0] || 'pt-BR';
}
function getT(lang: string) {
  const langKey = (typeof lang === 'string' && lang in translations ? lang : 'pt-BR') as Lang;
  return translations[langKey];
}
async function getAdminUser(req: NextRequest, t: any) {
  const auth = req.headers.get('authorization');
  if (!auth) return { error: t.users.unauthorized };
  const token = auth.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    if (decoded.role !== 'admin') return { error: t.users.forbidden };
    return { admin: decoded };
  } catch {
    return { error: t.users.invalidToken };
  }
}

export async function GET(req: NextRequest) {
  const lang = getLang(req);
  const t = getT(lang);
  const { error, admin } = await getAdminUser(req, t);
  if (error) return NextResponse.json({ error }, { status: 401 });
  const users = await prisma.user.findMany({ select: { id: true, name: true, email: true, role: true, createdAt: true } });
  return NextResponse.json({ users });
}

export async function POST(req: NextRequest) {
  const lang = getLang(req);
  const t = getT(lang);
  const { error, admin } = await getAdminUser(req, t);
  if (error) return NextResponse.json({ error }, { status: 401 });
  const { name, email, password, role = 'user' } = await req.json();
  if (!name || !email || !password) {
    return NextResponse.json({ error: t.users.required }, { status: 400 });
  }
  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) {
    return NextResponse.json({ error: t.users.emailExists }, { status: 400 });
  }
  const bcrypt = require('bcryptjs');
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { name, email, password: hashedPassword, role } });
  return NextResponse.json({ message: t.users.created, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
}

export async function PUT(req: NextRequest) {
  const lang = getLang(req);
  const t = getT(lang);
  const { error, admin } = await getAdminUser(req, t);
  if (error) return NextResponse.json({ error }, { status: 401 });
  const { id, name, email, role } = await req.json();
  if (!id || !name || !email || !role) {
    return NextResponse.json({ error: t.users.required }, { status: 400 });
  }
  const user = await prisma.user.update({ where: { id }, data: { name, email, role } });
  return NextResponse.json({ message: t.users.updated, user });
}

export async function DELETE(req: NextRequest) {
  const lang = getLang(req);
  const t = getT(lang);
  const { error, admin } = await getAdminUser(req, t);
  if (error) return NextResponse.json({ error }, { status: 401 });
  const { id } = await req.json();
  if (!id) {
    return NextResponse.json({ error: t.users.required }, { status: 400 });
  }
  await prisma.user.delete({ where: { id } });
  return NextResponse.json({ message: t.users.deleted });
} 