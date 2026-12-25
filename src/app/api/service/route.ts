import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { CreateServiceClinicSchema } from '@/app/validation/validation';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = CreateServiceClinicSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status: 400 }
      );
    }
    const newServiceClinic = await prisma.service.create({
      data: validation.data,
    });
    return NextResponse.json(
      { message: 'Service created successfully', data: newServiceClinic },
      { status: 201 }
    );
  } catch (error) {
    console.log('create service error', error);
    const code = (error as { code?: string }).code;
    if (code === 'P2002') {
      return NextResponse.json(
        { message: 'This service already exists' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const services = await prisma.service.findMany({where :{isAvailable:true},
    orderBy:{name:'asc'}});
    return NextResponse.json(
      { message: 'service is retrieved successfully', data: services },
      { status: 200 }
    );
  } catch (error) {
    console.log('get service error', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
