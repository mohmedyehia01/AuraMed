import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { UpdateVisitHistorySchema } from '../../../validation/validation';
import { IRouteParams } from '@/types/index';

export async function GET(req: NextRequest, { params }: IRouteParams) {
  try {
    const { id } = await params;
    const visitHistory = await prisma.visitHistory.findUnique({
      where: { id }, 
    });
    if (!visitHistory) {
      return NextResponse.json(
        { message: 'visit history not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { message: 'visit history found', data: visitHistory },
      { status: 200 }
    );
  } catch (error) {
    console.log('get visit history error ', error);
    return NextResponse.json(
      { message: 'internal server error' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest, { params }: IRouteParams) {
  try {
    const { id } = await params;
    const body = await req.json();
    const validation = UpdateVisitHistorySchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status:400}
      );
    }
    const visitHistory = await prisma.visitHistory.findUnique({
      where: { id },
    });
    if (!visitHistory) {
      return NextResponse.json(
        { message: 'visit history not found' },
        { status: 404 }
      );
    }
    const updatedVisitHistory = await prisma.visitHistory.update({
      where: { id },
      data: validation.data,
    });
    return NextResponse.json(
      {
        message: 'visit history updated successfully',
        data: updatedVisitHistory,
      },
      { status: 200 }
    );
  } catch (error) {
    console.log('update visit history error', error);
    return NextResponse.json(
      { message: 'internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, { params }: IRouteParams) {
  try {
    const { id } = await params;
    const visitHistory = await prisma.visitHistory.findUnique({
      where: { id },
    });
    if (!visitHistory) {
      return NextResponse.json(
        { message: 'visit history not found' },
        { status: 404 }
      );
    }
    const deletedVisit = await prisma.visitHistory.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: 'Visit history deleted successfully', data: deletedVisit },
      { status: 200 }
    );
  } catch (error) {
    console.log('delete visit history error', error);
    return NextResponse.json(
      { message: 'internal server error' },
      { status: 500 }
    );
  }
}
