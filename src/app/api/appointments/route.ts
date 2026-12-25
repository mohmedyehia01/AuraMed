import {NextRequest,NextResponse} from 'next/server';
import {prisma} from '@/lib/prisma';
import {CreateAppointmentSchema} from '@/app/validation/validation';

export  async function POST (req:NextRequest) {
  try{
    const body = await req.json();
    const validation = CreateAppointmentSchema.safeParse(body);
    if (!validation.success){
      return NextResponse.json({message:validation.error.issues[0].message},{status:400});
      }

      const patient = await prisma.patient.findUnique({where:{id:validation.data.patientId}});
      if(!patient){
        return NextResponse.json({message:"this user is not a patient"},{status:400})
      }
      const doctor = await prisma.doctor.findUnique({where:{id:validation.data.doctorId}})
      if(!doctor){
        return NextResponse.json({message:"this doctor is not exist"},{status:400})
      }
      const service = await prisma.service.findUnique({where:{id:validation.data.serviceId}})
      if(!service){
        return NextResponse.json({message:"this service is not exist"},{status:400})
      }
      const newAppointment = await prisma.appointment.create({data:validation.data});
      return NextResponse.json({message:"appointment is created successfully",data: newAppointment},{status:201});
    }catch(error){
      console.log("created appointment error",error)
      const code = (error as {code? :string}).code ;
      if (code==="P2002"){
        return NextResponse.json({message:"this user has appointment already"},{status:409})
    }
    if (code==="P2003"){
      return NextResponse.json({message:"this user or department does not exist"},{status:400})

    }
    return NextResponse.json({message:"Internal server error"},{status:500})
  }
  
};

