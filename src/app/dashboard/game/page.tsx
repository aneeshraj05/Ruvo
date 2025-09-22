import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  BrainCircuit,
  Puzzle,
  Sprout,
  Star,
  Swords,
  Trophy,
} from 'lucide-react';

const gameModes = [
  {
    title: 'Subject Quiz',
    description: 'Test your knowledge with multiple-choice questions.',
    icon: <Swords className="h-8 w-8" />,
    badge: 'New',
  },
  {
    title: 'STEM Puzzles',
    description: 'Solve intricate puzzles to sharpen your logic.',
    icon: <Puzzle className="h-8 w-8" />,
    badge: 'Coming Soon',
  },
  {
    title: 'Flashcard Blitz',
    description: 'Memorize key concepts with rapid-fire flashcards.',
    icon: <BrainCircuit className="h-8 w-8" />,
    badge: 'Coming Soon',
  },
];

const userStats = [
  { label: 'XP Points', value: '1,250', icon: <Star className="h-6 w-6" /> },
  { label: 'Current Level', value: '8', icon: <Sprout className="h-6 w-6" /> },
  { label: 'Badges Earned', value: '5', icon: <Trophy className="h-6 w-6" /> },
];

export default function GameModePage() {
  return (
    <div className="flex flex-1 flex-col gap-8 p-4 md:p-8">
      <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Game Mode
        </h1>
        <p className="text-muted-foreground">
          Apply your knowledge in fun and interactive ways.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Stats</CardTitle>
          <CardDescription>
            Keep track of your progress and achievements.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {userStats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-4 rounded-lg border p-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {stat.icon}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {gameModes.map((game) => (
          <Card
            key={game.title}
            className="transform-gpu transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-accent">{game.icon}</div>
                <CardTitle>{game.title}</CardTitle>
              </div>
              {game.badge && (
                <Badge
                  variant={
                    game.badge === 'New' ? 'default' : 'secondary'
                  }
                  className={game.badge === 'New' ? 'bg-accent text-accent-foreground' : ''}
                >
                  {game.badge}
                </Badge>
              )}
            </CardHeader>
            <CardContent>
              <CardDescription>{game.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
