import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Trophy } from 'lucide-react';

const leaderboardData = [
  {
    rank: 1,
    name: 'Alex Johnson',
    xp: 12500,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
    initials: 'AJ',
  },
  {
    rank: 2,
    name: 'Maria Garcia',
    xp: 11800,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
    initials: 'MG',
  },
  {
    rank: 3,
    name: 'Sam Lee',
    xp: 11250,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
    initials: 'SL',
  },
  {
    rank: 4,
    name: 'Chen Wang',
    xp: 10500,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026707d',
    initials: 'CW',
  },
  {
    rank: 5,
    name: 'Fatima Ahmed',
    xp: 9800,
    avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026708d',
    initials: 'FA',
  },
];

export default function LeaderboardPage() {
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h1 className="font-headline text-3xl font-bold tracking-tight">
            Leaderboard
          </h1>
          <p className="text-muted-foreground">
            See who's at the top of their game.
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-accent" />
            Top Students
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16 text-center">Rank</TableHead>
                <TableHead>Student</TableHead>
                <TableHead className="text-right">XP</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {leaderboardData.map((user) => (
                <TableRow
                  key={user.rank}
                  className={user.rank <= 3 ? 'bg-primary/5' : ''}
                >
                  <TableCell className="text-center font-bold">
                    {user.rank}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{user.initials}</AvatarFallback>
                      </Avatar>
                      <span>{user.name}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-semibold">
                    {user.xp.toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
