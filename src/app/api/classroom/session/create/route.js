import { connect } from "@/dbConfig/dbConfig";
import ClassroomSession from "@/models/classroomSessionModel";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextResponse } from "next/server";

connect();

export async function POST(request) {
  try {

    const userId = getDataFromToken(request);
    const body = await request.json();

    const session = await ClassroomSession.create({
      userId,
      totalStudents: body.totalStudents,
      emptySeats: body.emptySeats,
      mobileDetected: body.mobileDetected,
      teacherPresent: body.teacherPresent,
      duration: body.duration,
    });

    return NextResponse.json({
      success: true,
      message: "Session saved",
      session,
    });

  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 401 }
    );
  }
}