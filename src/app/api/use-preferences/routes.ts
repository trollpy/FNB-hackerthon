import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs';
import clientPromise from '@/lib/mongodb';
import { UserPreferences } from '@/types/user';

export async function GET(request: NextRequest) {
  try {
    const { userId } = auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db('climatecrop');
    
    const preferences = await db
      .collection('user_preferences')
      .findOne({ userId });

    if (!preferences) {
      return NextResponse.json({
        userId,
        province: '',
        crops: [],
        alertPreferences: {
          frost: true,
          drought: true,
          flood: true,
          heatwave: true,
          storm: true,
          pest: true,
        },
        smsEnabled: false,
        emailEnabled: true,
        onboardingCompleted: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
    }

    return NextResponse.json(preferences);
  } catch (error) {
    console.error('Error fetching user preferences:', error);
    return NextResponse.json(
      { error: 'Failed to fetch preferences' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const client = await clientPromise;
    const db = client.db('climatecrop');

    const preferences: UserPreferences = {
      userId,
      province: body.province,
      district: body.district,
      crops: body.crops,
      alertPreferences: body.alertPreferences,
      phoneNumber: body.phoneNumber,
      smsEnabled: body.smsEnabled,
      emailEnabled: body.emailEnabled,
      onboardingCompleted: body.onboardingCompleted,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    await db.collection('user_preferences').insertOne(preferences);

    return NextResponse.json(preferences, { status: 201 });
  } catch (error) {
    console.error('Error creating user preferences:', error);
    return NextResponse.json(
      { error: 'Failed to create preferences' },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { userId } = auth();

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const client = await clientPromise;
    const db = client.db('climatecrop');

    const updateData = {
      ...body,
      updatedAt: new Date(),
    };

    const result = await db.collection('user_preferences').updateOne(
      { userId },
      { $set: updateData }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'Preferences not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error updating user preferences:', error);
    return NextResponse.json(
      { error: 'Failed to update preferences' },
      { status: 500 }
    );
  }
}