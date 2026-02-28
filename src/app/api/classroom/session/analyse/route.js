import { connect } from "@/dbConfig/dbConfig";
import ClassroomSession from "@/models/classroomSessionModel";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextResponse } from "next/server";

connect();

export async function GET(request) {
  try {

    const userId = getDataFromToken(request);

    const sessions = await ClassroomSession.find({ user:userId });

    const totalClasses = sessions.length;

    const avgStudents =
      totalClasses > 0
        ? sessions.reduce((sum, s) => sum + s.totalStudents, 0) / totalClasses
        : 0;

    const totalMobiles =
      sessions.reduce((sum, s) => sum + s.mobileDetected, 0);

    const avgDuration =
      totalClasses > 0
        ? sessions.reduce((sum, s) => sum + s.duration, 0) / totalClasses
        : 0;

    return NextResponse.json({
      totalClasses,
      avgStudents,
      totalMobiles,
      avgDuration,
    });

  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 401 }
    );
  }
}