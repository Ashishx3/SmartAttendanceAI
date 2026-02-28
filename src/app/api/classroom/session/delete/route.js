import { connect } from "@/dbConfig/dbConfig";
import ClassroomSession from "@/models/classroomSessionModel";
import { getDataFromToken } from "@/helpers/getDataFromToken";
import { NextResponse } from "next/server";

connect();

export async function DELETE(request, { params }) {
  try {

    const userId = getDataFromToken(request);

    const session = await ClassroomSession.findOneAndDelete({
      _id: params.id,
      userId,
    });

    if (!session) {
      return NextResponse.json(
        { error: "Session not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Deleted successfully",
    });

  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 401 }
    );
  }
}