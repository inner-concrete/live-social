import { BadRequestException, Body, Controller, Get, Post } from '@nestjs/common';

interface LiveRoom {
  id: string;
  title: string;
  viewerCount: number;
  status: 'live';
}

interface CreateRoomBody {
  title?: string;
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

  @Post()
  createRoom(@Body() body: CreateRoomBody): LiveRoom {
    const title = body.title?.trim();
    if (!title) {
      throw new BadRequestException('A room title is required.');
    }

    const room: LiveRoom = {
      id: `room-${liveRooms.length + 1}`,
      title,
      viewerCount: 1,
      status: 'live',
    };
    liveRooms.unshift(room);
    return room;
  }
}
