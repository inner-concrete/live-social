import { Controller, Get } from '@nestjs/common';

interface LiveRoom {
  id: string;
  title: string;
  viewerCount: number;
  status: 'live';
}

const liveRooms: LiveRoom[] = [
  {
    id: 'room-foundation',
    title: 'Building Live Social',
    viewerCount: 12,
    status: 'live',
  },
  {
    id: 'room-community',
    title: 'Open community lounge',
    viewerCount: 7,
    status: 'live',
  },
];

@Controller('rooms')
export class RoomsController {
  @Get()
  getRooms(): LiveRoom[] {
    return liveRooms;
  }
}
