import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { CreateVisitHistorySchema } from '../../validation/validation';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = CreateVisitHistorySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status: 400 }
      );
    }
    const patient = await prisma.patient.findUnique({
      where: { id: validation.data.patientId },
    });
    if (!patient) {
      return NextResponse.json(
        { message: 'Patient not found' },
        { status: 404 }
      );
    }
    const newVisit = await prisma.visitHistory.create({
      data: validation.data,
    });
    return NextResponse.json(
      { message: 'visit history created successfully', data: newVisit },
      { status: 201 }
    );
  } catch (error) {
    console.log('created visit error', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
export async function GET(req: NextRequest) {
  try {
    const patientId = req.nextUrl.searchParams.get('patientId');
    const visitHistory = await prisma.visitHistory.findMany({
      where: { patientId: patientId ?? undefined },
      orderBy: { visitDate: 'desc' },
    });
    return NextResponse.json(
      {
        message: 'visit history is retrieved successfully',
        data: visitHistory,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log('get visit history error', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
