import { NextRequest, NextResponse } from 'next/server';

// In-memory storage for demonstration (would be replaced with database in production)
let rides: any[] = [];

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const userId = url.searchParams.get('userId') || 'default';
  
  // Filter rides by user ID
  const userRides = rides.filter(ride => ride.userId === userId);
  
  return NextResponse.json(userRides);
}

export async function POST(request: NextRequest) {
  try {
    const rideData = await request.json();
    
    // Add timestamp and user ID
    const newRide = {
      id: rides.length + 1,
      userId: rideData.userId || 'default',
      ...rideData,
      createdAt: new Date().toISOString()
    };
    
    rides.push(newRide);
    
    return NextResponse.json({ success: true, ride: newRide }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to save ride data' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    const userId = url.searchParams.get('userId') || 'default';
    
    if (!id) {
      return NextResponse.json({ error: 'Ride ID is required' }, { status: 400 });
    }
    
    // Filter rides by both ID and user ID for security
    rides = rides.filter(ride => !(ride.id === parseInt(id) && ride.userId === userId));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete ride data' }, { status: 500 });
  }
}