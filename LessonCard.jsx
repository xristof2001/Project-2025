import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Calendar, Users, DollarSign, BookOpen, Clock, CheckCircle, XCircle, User } from "lucide-react";

export default function LessonCard({ lesson, tutors, students, onPaymentToggle }) {
  const tutor = tutors.find(t => t.id === lesson.tutor_id);

  // Support both new (student_id) and old (student_ids) data structures
  const isIndividualLesson = !!lesson.student_id;
  const student = isIndividualLesson ? students.find(s => s.id === lesson.student_id) : null;
  const lessonStudents = !isIndividualLesson 
    ? students.filter(s => lesson.student_ids?.includes(s.id)) 
    : (student ? [student] : []);
  
  const displayCost = isIndividualLesson ? lesson.cost : lesson.total_cost;
  const displayGroupSize = isIndividualLesson ? (lesson.group_size || 1) : (lesson.student_ids?.length || 0);

  return (
    <Card className="border-slate-200 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-emerald-500 flex items-center justify-center shadow-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{lesson.subject}</h3>
              <p className="text-sm text-slate-600">with {tutor?.name}</p>
            </div>
          </div>
          <Badge 
            className={`${
              lesson.payment_status === 'paid' 
                ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
                : 'bg-amber-100 text-amber-800 border-amber-200'
            } border`}
          >
            {lesson.payment_status === 'paid' ? (
              <>
                <CheckCircle className="w-3 h-3 mr-1" />
                Paid
              </>
            ) : (
              <>
                <XCircle className="w-3 h-3 mr-1" />
                Pending
              </>
            )}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Date and Duration */}
        <div className="flex items-center gap-4 text-sm text-slate-600">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{format(new Date(lesson.date), "MMM d, yyyy 'at' h:mm a")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{lesson.duration}min</span>
          </div>
        </div>

        {/* Students */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Users className="w-4 h-4 text-slate-500" />
            <span className="text-sm font-medium text-slate-700">Students ({displayGroupSize})</span>
          </div>
          <div className="space-y-1">
            {lessonStudents.map((s) => (
              <div key={s.id} className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center">
                  <span className="text-white font-medium text-xs">
                    {s.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <span className="text-sm text-slate-700">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pricing */}
        <div className="bg-slate-50 rounded-lg p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="w-4 h-4 text-slate-500" />
              <span className="text-sm text-slate-600">
                {isIndividualLesson ? "Lesson Cost" : "Total Cost"}
                {displayGroupSize > 1 && <span className="text-xs"> (Group of {displayGroupSize})</span>}
              </span>
            </div>
            <span className="font-bold text-slate-900">${displayCost}</span>
          </div>
        </div>

        {/* Payment Toggle */}
        <div className="flex justify-end">
          <Button
            onClick={() => onPaymentToggle(lesson)}
            variant={lesson.payment_status === 'paid' ? 'outline' : 'default'}
            size="sm"
            className={lesson.payment_status === 'paid' 
              ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
              : 'bg-emerald-600 hover:bg-emerald-700'
            }
          >
            {lesson.payment_status === 'paid' ? 'Mark as Pending' : 'Mark as Paid'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
