import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'default_secret';

const translations = {
  'pt-BR': {
    login: {
      required: 'E-mail e senha são obrigatórios.',
      invalid: 'E-mail ou senha inválidos.',
      success: 'Login realizado com sucesso!'
    }
  },
  'en-US': {
    login: {
      required: 'Email and password are required.',
      invalid: 'Invalid email or password.',
      success: 'Login successful!'
    }
  }
} as const;

type Lang = keyof typeof translations;

export async function POST(req: NextRequest) {
  const { email, password, lang = 'pt-BR' } = await req.json();
  const langKey = (typeof lang === 'string' && lang in translations ? lang : 'pt-BR') as Lang;
  const t = translations[langKey];

  if (!email || !password) {
    return NextResponse.json({ error: t.login.required }, { status: 400 }); 
  }

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return NextResponse.json({ error: t.login.invalid }, { status: 401 });
  }

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    return NextResponse.json({ error: t.login.invalid }, { status: 401 });
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '7d' });

  return NextResponse.json({ message: t.login.success, token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
} 