import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const translations = {
  'pt-BR': {
    register: {
      required: 'Todos os campos são obrigatórios.',
      emailExists: 'Já existe um usuário com este e-mail.',
      success: 'Usuário criado com sucesso!'
    }
  },
  'en-US': {
    register: {
      required: 'All fields are required.',
      emailExists: 'A user with this email already exists.',
      success: 'User created successfully!'
    }
  }
} as const;

type Lang = keyof typeof translations;

export async function POST(req: NextRequest) {
  const { name, email, password, lang = 'pt-BR' } = await req.json();
  const langKey = (typeof lang === 'string' && lang in translations ? lang : 'pt-BR') as Lang;
  const t = translations[langKey];

  if (!name || !email || !password) {
    return NextResponse.json({ error: t.register.required }, { status: 400 });
  }

  const userExists = await prisma.user.findUnique({ where: { email } });
  if (userExists) {
    return NextResponse.json({ error: t.register.emailExists }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword }
  });

  return NextResponse.json({ message: t.register.success, user: { id: user.id, name: user.name, email: user.email } });
} 