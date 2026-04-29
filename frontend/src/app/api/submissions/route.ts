import { NextRequest, NextResponse } from "next/server";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

const DB_PATH = join(process.cwd(), "src/data/submissions.json");

function readSubmissions(){
    try {
        if (!existsSync(DB_PATH)) return [];
        return JSON.parse(readFileSync(DB_PATH, "utf-8"));
    } catch (error) {
        return [];
    }
};

function writeSubmissions(data: any[]){
    writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
};

export async function GET(){
    const submissions = readSubmissions();
    return NextResponse.json(submissions);
}

export async function POST(request: NextRequest){
    const body = await request.json();

    if (!body.userWallet || !body.skill || !body.answer || !body.taskId){
        return NextResponse.json({error: "Field tidak lengkap"}, {status: 400})
    };

    const existing = readSubmissions();

    const isAlreadySubmitted = existing.some(
        (s: any) => s.userWallet === body.userWallet && s.taskId === body.taskId && s.status !== 'rejected'
    );

    if (isAlreadySubmitted) {
        return NextResponse.json(
            { error: "Tugas ini sudah dikirim sebelumnya" }, 
            { status: 400 }
        );
    }

    const submission = {
        id: `sub_${Date.now()}`,
        taskId: body.taskId,
        userWallet: body.userWallet,
        skill: body.skill,
        answer: body.answer,
        timestamp: Date.now(),
        status: 'pending',
    };

    writeSubmissions([...existing, submission]);

    return NextResponse.json(submission, { status: 201 });
}