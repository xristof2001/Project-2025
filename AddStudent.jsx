import React, { useState } from "react";
import { Student } from "@/entities/Student";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { UserPlus, Loader2, CheckCircle } from "lucide-react";

export default function AddStudentPage() {
  const [studentData, setStudentData] = useState({
    name: '',
    email: '',
    phone: '',
    grade_level: '',
    parent_contact: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [justCreated, setJustCreated] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!studentData.name.trim()) return;

    setIsSubmitting(true);
    try {
      await Student.create({
        name: studentData.name.trim(),
        email: studentData.email.trim() || undefined,
        phone: studentData.phone.trim() || undefined,
        grade_level: studentData.grade_level.trim() || undefined,
        parent_contact: studentData.parent_contact.trim() || undefined,
        notes: studentData.notes.trim() || undefined
      });

      // Reset form and show success
      setStudentData({
        name: '',
        email: '',
        phone: '',
        grade_level: '',
        parent_contact: '',
        notes: ''
      });
      setJustCreated(true);
      setTimeout(() => setJustCreated(false), 3000);
    } catch (error) {
      console.error("Error creating student:", error);
    }
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Add New Student</h1>
          <p className="text-slate-600">Register a new student for tutoring lessons.</p>
        </div>

        {justCreated && (
          <Card className="border-emerald-200 bg-emerald-50 mb-6">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 text-emerald-800">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Student added successfully!</span>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border-slate-200 bg-white/80 backdrop-blur-sm shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-slate-900">
              <UserPlus className="w-5 h-5 text-blue-600" />
              Student Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-slate-700 font-medium">
                  Student Name *
                </Label>
                <Input
                  id="name"
                  value={studentData.name}
                  onChange={(e) => setStudentData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter student's full name"
                  className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700 font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    value={studentData.email}
                    onChange={(e) => setStudentData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="student@example.com"
                    className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-700 font-medium">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    value={studentData.phone}
                    onChange={(e) => setStudentData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="e.g., +30 123 456 7890"
                    className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="grade_level" className="text-slate-700 font-medium">
                    Grade Level
                  </Label>
                  <Input
                    id="grade_level"
                    value={studentData.grade_level}
                    onChange={(e) => setStudentData(prev => ({ ...prev, grade_level: e.target.value }))}
                    placeholder="e.g., A' Λυκείου, 5th Grade"
                    className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parent_contact" className="text-slate-700 font-medium">
                    Parent Contact
                  </Label>
                  <Input
                    id="parent_contact"
                    value={studentData.parent_contact}
                    onChange={(e) => setStudentData(prev => ({ ...prev, parent_contact: e.target.value }))}
                    placeholder="Parent phone or email"
                    className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes" className="text-slate-700 font-medium">
                  Additional Notes
                </Label>
                <Textarea
                  id="notes"
                  value={studentData.notes}
                  onChange={(e) => setStudentData(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="Any special requirements, learning preferences, or additional information..."
                  className="bg-white border-slate-200 focus:border-blue-400 focus:ring-blue-400/20 h-24"
                />
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={!studentData.name.trim() || isSubmitting}
                  className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 shadow-lg"
                  size="lg"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Adding Student...
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-5 h-5 mr-2" />
                      Add Student
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}