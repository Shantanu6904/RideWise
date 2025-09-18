// lib/api.ts
export interface RideData {
  date: string;
  distance: number;
  duration: string;
  fuel: number;
  avgSpeed: number;
  maxSpeed: number;
  efficiency: number;
  route: string;
  weather: string;
  userId?: string;
}

export async function saveRide(rideData: RideData) {
  try {
    const response = await fetch('/api/rides', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(rideData),
    });
    
    if (!response.ok) {
      throw new Error('Failed to save ride data');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error saving ride:', error);
    throw error;
  }
}

export async function getRides(userId?: string) {
  try {
    const url = userId ? `/api/rides?userId=${userId}` : '/api/rides';
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error('Failed to fetch rides');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error fetching rides:', error);
    throw error;
  }
}

export async function deleteRide(id: number, userId?: string) {
  try {
    const url = userId ? `/api/rides?id=${id}&userId=${userId}` : `/api/rides?id=${id}`;
    const response = await fetch(url, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete ride');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error deleting ride:', error);
    throw error;
  }
}