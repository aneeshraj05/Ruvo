import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Atom, Award, BookOpen, Calculator, Dna, Star, Trophy } from 'lucide-react';

const badges = [
  { name: 'Math Whiz', icon: <Calculator className="h-6 w-6" />, color: 'text-blue-500' },
  { name: 'Physics Pro', icon: <Atom className="h-6 w-6" />, color: 'text-green-500' },
  { name: 'Biology Buff', icon: <Dna className="h-6 w-6" />, color: 'text-red-500' },
  { name: 'Top Learner', icon: <Award className="h-6 w-6" />, color: 'text-yellow-500' },
  { name: 'Perfect Score', icon: <Trophy className="h-6 w-6" />, color: 'text-purple-500' },
];

export default function ProfilePage() {
  return (
    <div className="flex-1 space-y-8 p-4 md:p-8">
       <div>
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Your Profile
        </h1>
        <p className="text-muted-foreground">
          Manage your account and track your achievements.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 border-4 border-primary">
                <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
                <AvatarFallback>AJ</AvatarFallback>
              </Avatar>
              <CardTitle className="pt-4 font-headline text-2xl">Alex Johnson</CardTitle>
              <CardDescription>Level 8 Learner</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button>Edit Profile</Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
           <Card>
             <CardHeader>
               <CardTitle>Your Progress</CardTitle>
             </CardHeader>
             <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2">
               <div className="flex items-center gap-4 rounded-lg border p-4">
                  <Star className="h-8 w-8 text-yellow-400" />
                  <div>
                    <p className="text-sm text-muted-foreground">Total XP</p>
                    <p className="text-2xl font-bold">1,250</p>
                  </div>
               </div>
               <div className="flex items-center gap-4 rounded-lg border p-4">
                  <BookOpen className="h-8 w-8 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Subjects Mastered</p>
                    <p className="text-2xl font-bold">3</p>
                  </div>
               </div>
             </CardContent>
           </Card>

           <Card className="mt-8">
             <CardHeader>
               <CardTitle>Badges Earned</CardTitle>
               <CardDescription>A collection of your achievements.</CardDescription>
             </CardHeader>
             <CardContent>
              <div className="flex flex-wrap gap-4">
                  {badges.map(badge => (
                    <div key={badge.name} className="flex flex-col items-center gap-2 text-center">
                      <div className={`flex h-16 w-16 items-center justify-center rounded-full bg-muted ${badge.color}`}>
                        {badge.icon}
                      </div>
                      <p className="text-xs font-medium">{badge.name}</p>
                    </div>
                  ))}
              </div>
             </CardContent>
           </Card>
        </div>
      </div>
    </div>
  );
}
