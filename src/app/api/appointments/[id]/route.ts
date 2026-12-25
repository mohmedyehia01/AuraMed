import { NextResponse, NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { UpdateAppointmentSchema } from '../../../../app/validation/validation';
import { IRouteParams } from '@/types/index';
export async function GET(req: NextRequest, { params }: IRouteParams) {
  try {
    const { id } = await params;
    const appointment = await prisma.appointment.findUnique({
      where: { id },
      include: {
        doctor: true,
        service: true,
        patient: {
          include: {
            visitHistory: {
              orderBy: { visitDate: 'desc' },
              select: {
                id: true,
                visitDate: true,
                doctorName: true,
                diagnosis: true,
                prescription: true,
              },
            },
          },
        },
      },
    });
    if (!appointment) {
      return NextResponse.json(
        { message: 'appointment is not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { message: 'appointment is found', appointment },
      { status: 200 }
    );
  } catch (error) {
    console.log('get appointemnt is error', error);
    return NextResponse.json(
      { message: 'internal server error' },
      { status: 500 }
    );
  }
}
export async function PATCH(req: NextRequest, { params }: IRouteParams) {
  try {
    const { id } = await params;
    const appointment = await prisma.appointment.findUnique({ where: { id } });
    if (!appointment) {
      return NextResponse.json(
        { message: 'appointment not found' },
        { status: 404 }
      );
    }
    const body = await req.json();
    const validation = UpdateAppointmentSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status: 400 }
      );
    }
    const updateAppoointment = await prisma.appointment.update({
      where: { id: id },
      data: validation.data,
    });

    return NextResponse.json(
      { message: 'appointment is updated', data: updateAppoointment },
      { status: 200 }
    );
  } catch (error) {
    console.log('error update appointment', error);
    const code = (error as { code?: string }).code;
    if (code === 'P2003') {
      return NextResponse.json(
        { message: 'Related record not found' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
export async function DELETE(req: NextRequest, { params }: IRouteParams) {
  try {
    const { id } = await params;
    const appointmentdelete = await prisma.appointment.findUnique({
      where: { id: id },
    });
    if (!appointmentdelete) {
      return NextResponse.json(
        { message: 'Appointment not found' },
        { status: 404 }
      );
    }
    const deletedAppointment = await prisma.appointment.delete({
      where: { id },
    });
    return NextResponse.json(
      { message: 'Appointment deleted successfully', data: deletedAppointment },
      { status: 200 }
    );
  } catch (error) {
    console.log('error delete appointment', error);
    const code = (error as { code?: string }).code;
    if (code === 'P2025') {
      return NextResponse.json(
        { message: 'Appointment not found' },
        { status: 404 }
      );
    }

    if (code === 'P2003') {
      return NextResponse.json(
        { message: 'Cannot delete appointment due to related records' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}
