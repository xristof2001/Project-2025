import React, { useState, useEffect } from "react";
import { Tutor, Student, Lesson } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CalendarDays, Plus, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

import TutorSelector from "../components/lessons/TutorSelector";
import StudentSelector from "../components/lessons/StudentSelector";
import PricingCalculator from "../components/lessons/PricingCalculator";

const PRICING_TIERS = {
  1: 25,
  2: 15,
  3: 12.5
};

export default function CreateLessonPage() {
  const navigate = useNavigate();
  const [tutors, setTutors] = useState([]);
  const [students, setStudents] = useState([]);
  const [selectedTutor, setSelectedTutor] = useState(null);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [lessonData, setLessonData] = useState({
    date: '',
    subject: '',
    duration: 60,
    notes: ''
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [tutorsData, studentsData] = await Promise.all([
        Tutor.list(),
        Student.list()
      ]);
      setTutors(tutorsData);
      setStudents(studentsData);
    } catch (error) {
      console.error("Error loading data:", error);
    }
    setIsLoading(false);
  };

  const handleStudentToggle = (student) => {
    setSelectedStudents(prev => {
      const isSelected = prev.some(s => s.id === student.id);
      if (isSelected) {
        return prev.filter(s => s.id !== student.id);
      } else if (prev.length < 3) {
        return [...prev, student];
      }
      return prev;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedTutor || selectedStudents.length === 0 || !lessonData.date || !lessonData.subject) {
      return;
    }

    setIsSubmitting(true);
    try {
      const groupSize = selectedStudents.length;
      const costPerStudent = PRICING_TIERS[groupSize];
      const sessionId = crypto.randomUUID(); // Generate a unique ID for this session

      const lessonsToCreate = selectedStudents.map(student => ({
        tutor_id: selectedTutor.id,
        student_id: student.id,
        session_id: sessionId,
        date: lessonData.date,
        duration: lessonData.duration,
        group_size: groupSize,
        cost: costPerStudent, // Renamed from cost_per_student
        subject: lessonData.subject,
        notes: lessonData.notes,
        payment_status: 'pending'
      }));

      // Use a bulk creation method if available, assuming Lesson entity has one
      await Lesson.bulkCreate(lessonsToCreate);

      navigate(createPageUrl("ManageLessons"));
    } catch (error) {
      console.error("Error creating lessons:", error); // Updated error message
    }
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-slate-600">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Create New Lesson</h1>
          <p className="text-slate-600">Set up a new tutoring session with pricing automatically calculated.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              <TutorSelector
                tutors={tutors}
                selectedTutor={selectedTutor}
                onTutorSelect={setSelectedTutor}
              />

              <StudentSelector
                students={students}
                selectedStudents={selectedStudents}
                onStudentToggle={handleStudentToggle}
              />
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Lesson Details */}
              <Card className="border-slate-200 bg-white/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-900">
                    <CalendarDays className="w-5 h-5 text-blue-600" />
                    Lesson Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      value={lessonData.subject}
                      onChange={(e) => setLessonData(prev => ({ ...prev, subject: e.target.value }))}
                      placeholder="e.g., Mathematics, English, Science"
                      className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date">Date & Time</Label>
                    <Input
                      id="date"
                      type="datetime-local"
                      value={lessonData.date}
                      onChange={(e) => setLessonData(prev => ({ ...prev, date: e.target.value }))}
                      className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (minutes)</Label>
                    <Input
                      id="duration"
                      type="number"
                      min="15"
                      max="180"
                      value={lessonData.duration}
                      onChange={(e) => setLessonData(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                      className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="notes">Notes (optional)</Label>
                    <Textarea
                      id="notes"
                      value={lessonData.notes}
                      onChange={(e) => setLessonData(prev => ({ ...prev, notes: e.target.value }))}
                      placeholder="Any special requirements or notes for this lesson"
                      className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20 h-20"
                    />
                  </div>
                </CardContent>
              </Card>

              <PricingCalculator 
                groupSize={selectedStudents.length}
                duration={lessonData.duration}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={!selectedTutor || selectedStudents.length === 0 || !lessonData.date || !lessonData.subject || isSubmitting}
                className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg"
                size="lg"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creating Lesson...
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5 mr-2" />
                    Create Lesson
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
