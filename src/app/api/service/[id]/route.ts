import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { UpdateServiceClinicSchema } from '../../../../app/validation/validation';
import { IRouteParams } from '@/types';

export async function GET(req: NextRequest, { params }: IRouteParams) {
  try {
    const { id } = await params;
    const service = await prisma.service.findUnique({ where: { id } });
    if (!service) {
      return NextResponse.json(
        { message: 'service not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { message: 'service found', data: service },
      { status: 200 }
    );
  } catch (error) {
    console.log('get service error', error);
    return NextResponse.json(
      { message: 'internal server error' },
      { status: 500 }
    );
  }
}

export const PATCH = async (req: NextRequest, { params }: IRouteParams) => {
  try {
    const { id } = await params;
    const body = await req.json();
    const validation = UpdateServiceClinicSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { message: validation.error.issues[0].message },
        { status: 400 }
      );
    }
    const existingService = await prisma.service.findUnique({ where: { id } });
    if (!existingService) {
      return NextResponse.json(
        { message: 'Service not found' },
        { status: 404 }
      );
    }
    const updateServiceClinc = await prisma.service.update({
      where: { id },
      data: validation.data,
    });
    return NextResponse.json(
      { message: 'service is updated successfully', data: updateServiceClinc },
      { status: 200 }
    );
  } catch (error) {
    console.log('update service error', error);
    const code = (error as { code?: string }).code;
    if (code === 'P2002') {
      return NextResponse.json(
        { message: 'this service already exists' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
};

export const DELETE = async (req: NextRequest, { params }: IRouteParams) => {
  try {
    const { id } = await params;
    const deletedService = await prisma.service.findUnique({ where: { id } });
    if (!deletedService) {
      return NextResponse.json(
        { message: 'Service not found' },
        { status: 404 }
      );
    }
    const appointmentCount = await prisma.appointment.count({
      where: { serviceId: id },
    });
    if (appointmentCount > 0) {
      await prisma.service.update({
        where: { id },
        data: { isAvailable: false },
      });
      return NextResponse.json(
        { message: 'Service is linked to appointments, so it was deactivated' },
        { status: 200 }
      );
    } else {
      await prisma.service.delete({
        where: { id },
      });
      return NextResponse.json(
        { message: 'Service deleted successfully' },
        { status: 200 }
      );
    }
  } catch (error) {
    console.log('delete service error', error);
    const code = (error as { code?: string }).code;
    if (code === 'P2003') {
      return NextResponse.json(
        { message: 'This service is referenced by another entity' },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
};
