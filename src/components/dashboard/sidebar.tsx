"use client";

import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
} from "@/components/ui/sidebar";
import { GRADES, SUBJECTS_BY_GRADE } from "@/lib/constants";
import {
  Atom,
  BookOpen,
  LogOut,
  Swords,
  Trophy,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import { Separator } from "../ui/separator";

const navItems = [
  { href: "/dashboard", icon: <BookOpen />, label: "Learn" },
  { href: "/dashboard/game", icon: <Swords />, label: "Game Mode" },
  {
    href: "/dashboard/leaderboard",
    icon: <Trophy />,
    label: "Leaderboard",
  },
  { href: "/dashboard/profile", icon: <User />, label: "Profile" },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();

  const [currentGrade, setCurrentGrade] = useState(
    searchParams.get("grade") || ""
  );
  const [currentSubject, setCurrentSubject] = useState(
    searchParams.get("subject") || ""
  );
  const [availableSubjects, setAvailableSubjects] = useState<string[]>([]);

  useEffect(() => {
    const grade = searchParams.get("grade");
    const subject = searchParams.get("subject");
    
    if (grade) {
      setCurrentGrade(grade);
      const gradeNum = parseInt(grade, 10);
      const subjects = SUBJECTS_BY_GRADE[gradeNum] || [];
      setAvailableSubjects(subjects);
      
      if (subject && subjects.includes(subject)) {
        setCurrentSubject(subject);
      } else {
        // If subject is invalid for the grade, clear it
        setCurrentSubject("");
        updateURL(grade, "");
      }
    } else {
      setCurrentGrade("");
      setCurrentSubject("");
      setAvailableSubjects([]);
    }
  }, [searchParams]);
  
  const updateURL = (grade: string, subject: string) => {
    const params = new URLSearchParams();
    if (grade) params.set("grade", grade);
    if (subject) params.set("subject", subject);
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleGradeChange = (grade: string) => {
    setCurrentGrade(grade);
    const gradeNum = parseInt(grade, 10);
    const newSubjects = SUBJECTS_BY_GRADE[gradeNum] || [];
    setAvailableSubjects(newSubjects);
    setCurrentSubject(""); // Reset subject when grade changes
    updateURL(grade, "");
  };

  const handleSubjectChange = (subject: string) => {
    setCurrentSubject(subject);
    updateURL(currentGrade, subject);
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <Link
          href="/dashboard"
          className="flex items-center gap-2"
          prefetch={false}
        >
          <Atom className="h-8 w-8 text-primary" />
          <span className="font-headline text-xl font-semibold">
            STEM Voyage
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="p-2">
        <SidebarGroup>
          <div className="space-y-2">
            <div>
              <Label htmlFor="grade-select">Grade</Label>
              <Select value={currentGrade} onValueChange={handleGradeChange}>
                <SelectTrigger id="grade-select">
                  <SelectValue placeholder="Select Grade" />
                </SelectTrigger>
                <SelectContent>
                  {GRADES.map((grade) => (
                    <SelectItem key={grade} value={String(grade)}>
                      Grade {grade}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="subject-select">Subject</Label>
              <Select
                value={currentSubject}
                onValueChange={handleSubjectChange}
                disabled={!currentGrade}
              >
                <SelectTrigger id="subject-select">
                  <SelectValue placeholder="Select Subject" />
                </SelectTrigger>
                <SelectContent>
                  {availableSubjects.map((subject) => (
                    <SelectItem key={subject} value={subject}>
                      {subject}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </SidebarGroup>
        <Separator className="my-2" />
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
                  tooltip={item.label}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Link href="/" legacyBehavior passHref>
          <SidebarMenuButton tooltip="Logout">
            <LogOut />
            <span>Logout</span>
          </SidebarMenuButton>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
