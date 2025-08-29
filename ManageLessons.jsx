import React, { useState, useEffect, useCallback } from "react";
import { Lesson, Tutor, Student } from "@/entities/all";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, DollarSign, Calendar, TrendingUp, Loader2 } from "lucide-react";

import LessonCard from "../components/lessons/LessonCard";

export default function ManageLessonsPage() {
  const [lessons, setLessons] = useState([]);
  const [tutors, setTutors] = useState([]);
  const [students, setStudents] = useState([]);
  const [filteredLessons, setFilteredLessons] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const filterAndSortLessons = useCallback(() => {
    let filtered = [...lessons];

    // Filter by search term (student names)
    if (searchTerm) {
      filtered = filtered.filter(lesson => {
        const student = students.find(s => s.id === lesson.student_id);
        return student && student.name.toLowerCase().includes(searchTerm.toLowerCase());
      });
    }

    // Filter by payment status
    if (filterStatus !== 'all') {
      filtered = filtered.filter(lesson => lesson.payment_status === filterStatus);
    }

    // Sort lessons
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.date) - new Date(a.date);
        case 'student':
          const aStudent = students.find(s => s.id === a.student_id);
          const bStudent = students.find(s => s.id === b.student_id);
          const aName = aStudent?.name || '';
          const bName = bStudent?.name || '';
          return aName.localeCompare(bName);
        case 'amount':
          const aCost = a.cost || a.total_cost || 0;
          const bCost = b.cost || b.total_cost || 0;
          return bCost - aCost;
        default:
          return 0;
      }
    });

    setFilteredLessons(filtered);
  }, [lessons, searchTerm, sortBy, filterStatus, students]);

  useEffect(() => {
    filterAndSortLessons();
  }, [filterAndSortLessons]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [lessonsData, tutorsData, studentsData] = await Promise.all([
        Lesson.list('-created_date'),
        Tutor.list(),
        Student.list()
      ]);
      setLessons(lessonsData);
      setTutors(tutorsData);
      setStudents(studentsData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const handlePaymentToggle = async (lesson) => {
    try {
      const newStatus = lesson.payment_status === 'paid' ? 'pending' : 'paid';
      // Pass the entire lesson object along with the change to ensure all data is preserved.
      await Lesson.update(lesson.id, { ...lesson, payment_status: newStatus });
      
      setLessons(prev => prev.map(l => 
        l.id === lesson.id ? { ...l, payment_status: newStatus } : l
      ));
    } catch (error) {
      console.error("Error updating payment status:", error);
    }
  };

  // Calculate statistics - use filteredLessons for amount owed to reflect search results
  const totalLessons = lessons.length;
  const totalRevenue = lessons.reduce((sum, lesson) => {
    const cost = lesson.cost || lesson.total_cost || 0;
    return sum + cost;
  }, 0);
  const totalOwed = filteredLessons
    .filter(lesson => lesson.payment_status === 'pending')
    .reduce((sum, lesson) => {
      const cost = lesson.cost || lesson.total_cost || 0;
      return sum + cost;
    }, 0);
  const paidLessons = lessons.filter(lesson => lesson.payment_status === 'paid').length;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-slate-600">Loading lessons...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Manage Lessons</h1>
          <p className="text-slate-600">Track all your tutoring sessions and payments.</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Lessons</p>
                  <p className="text-2xl font-bold text-slate-900">{totalLessons}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-slate-900">${totalRevenue}</p>
                </div>
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-emerald-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">
                    {searchTerm ? `Amount Owed (${searchTerm})` : 'Amount Owed'}
                  </p>
                  <p className="text-2xl font-bold text-amber-600">${totalOwed}</p>
                </div>
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-amber-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-600">Paid Lessons</p>
                  <p className="text-2xl font-bold text-emerald-600">{paidLessons}</p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Badge className="bg-emerald-600 text-white">✓</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="border-slate-200 bg-white/80 backdrop-blur-sm mb-8">
          <CardHeader>
            <CardTitle>Filter & Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <Input
                  placeholder="Search by student name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                />
              </div>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date (Newest First)</SelectItem>
                  <SelectItem value="student">Student Name</SelectItem>
                  <SelectItem value="amount">Amount (Highest First)</SelectItem>
                </SelectContent>
              </Select>

              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20">
                  <SelectValue placeholder="Payment status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Lessons</SelectItem>
                  <SelectItem value="pending">Pending Payment</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Lessons Grid */}
        {filteredLessons.length === 0 ? (
          <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 bg-slate-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Calendar className="w-8 h-8 text-slate-400" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">No lessons found</h3>
              <p className="text-slate-600">
                {searchTerm || filterStatus !== 'all' 
                  ? 'Try adjusting your filters to see more results.'
                  : 'Start by creating your first lesson.'
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLessons.map((lesson) => (
              <LessonCard
                key={lesson.id}
                lesson={lesson}
                tutors={tutors}
                students={students}
                onPaymentToggle={handlePaymentToggle}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
